from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from geoalchemy2.elements import WKTElement
from geoalchemy2.shape import to_shape

from app.database import get_db
from app.models.service import Service
from app.schemas.service_schema import ServiceCreate, ServiceUpdate
from sqlalchemy import text
from app.auth.auth_dependency import get_current_admin

router = APIRouter(
    prefix="/services",
    tags=["Services"]
)

@router.get("/nearby")                 #find nearby services based on user location and radius with PostGIS spatial query
def find_nearby_services(
    latitude: float,
    longitude: float,
    radius: int,
    db: Session = Depends(get_db)
):

    query = text("""
        SELECT
            id,
            name,
            category,
            rating,

            ROUND(
                (
                    ST_Distance(
                        location::geography,
                        ST_SetSRID(
                            ST_MakePoint(:longitude, :latitude),
                            4326
                        )::geography
                    ) / 1000
                )::numeric,
                2
            ) AS distance

        FROM services

        WHERE ST_DWithin(
            location::geography,
            ST_SetSRID(
                ST_MakePoint(:longitude, :latitude),
                4326
            )::geography,
            :radius * 1000
        )

        ORDER BY distance
    """)

    result = db.execute(
        query,
        {
            "latitude": latitude,
            "longitude": longitude,
            "radius": radius
        }
    )

    return result.mappings().all()

# @router.get("/")                                 #test api to check if services router is working
# def get_services():
#     return {"message": "Services API Working"}

@router.get("/")
def get_services(db: Session = Depends(get_db)):
    # 1. pull all servicec ffrom the database
    services = db.query(Service).all()
    
    # 2. create response standard payload object list
    result = []
    for service in services:
        # Postgis binary location format la coordinate attributes madhe extract karne
        shape_point = to_shape(service.location)
        
        result.append({
            "id": service.id,
            "name": service.name,
            "category": service.category,
            "rating": service.rating,
            "latitude": shape_point.y,   # shape.y meann latitude number
            "longitude": shape_point.x,  # shape.x meann longitude number
            "created_at": service.created_at
        })
        
    return result


@router.post("/")              #create new service with location parsing and admin authentication
def create_service(
    service: ServiceCreate,
    db: Session = Depends(get_db),
    admin = Depends(get_current_admin)
):

    location = WKTElement(
        f"POINT({service.longitude} {service.latitude})",
        srid=4326
    )

    new_service = Service(
        name=service.name,
        category=service.category,
        location=location,
        rating=service.rating
    )

    db.add(new_service)
    db.commit()
    db.refresh(new_service)

    return {
        "message": "Service Created Successfully",
        "id": new_service.id
    }
    
    
@router.get("/")             #get all services
def get_all_services(db: Session = Depends(get_db)):
    services = db.query(Service).all()
    return services

# @router.get("/{service_id}")                   #get service by id
# def get_service(service_id: int, db: Session = Depends(get_db)):
#     service = db.query(Service).filter(Service.id == service_id).first()

#     if not service:
#         return {"message": "Service Not Found"}

#     return service

@router.get("/{service_id}")                      #get service by id with location parsing and custom response schema
def get_service(service_id: int, db: Session = Depends(get_db)):
    service = db.query(Service).filter(Service.id == service_id).first()
    
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    
    # Binary WKBElement la normal geometric point object madhe map karne
    shape_point = to_shape(service.location)
    
    # Custom python normal dict data parser dictionary schema
    return {
        "id": service.id,
        "name": service.name,
        "category": service.category,
        "rating": service.rating,
        "latitude": shape_point.y,   # shape.y mhanje Latitude value
        "longitude": shape_point.x,  # shape.x mhanje Longitude value
        "created_at": service.created_at
    }

@router.delete("/{service_id}")                    #delete service by id
def delete_service(
    service_id: int, 
    db: Session = Depends(get_db),
    admin = Depends(get_current_admin)
   ): 
    service = db.query(Service).filter(Service.id == service_id).first()

    if not service:
        return {"message": "Service Not Found"}

    db.delete(service)
    db.commit()
   
    return {"message": "Service Deleted Successfully"}


@router.put("/{service_id}")              #update service by id
def update_service(
    service_id: int,
    service_data: ServiceUpdate,
    db: Session = Depends(get_db),
    admin = Depends(get_current_admin)
):

    service = db.query(Service).filter(Service.id == service_id).first()

    if not service:
        return {"message": "Service Not Found"}

    service.name = service_data.name
    service.category = service_data.category
    service.rating = service_data.rating

    service.location = WKTElement(
        f"POINT({service_data.longitude} {service_data.latitude})",
        srid=4326
    )

    db.commit()

    return {"message": "Service Updated Successfully"}

