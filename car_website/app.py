"""
Flask backend for 3D Car Production Website
Serves static files and provides API endpoints for car data
"""

from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
import os

app = Flask(__name__, static_folder='static', static_url_path='')
CORS(app)

# Car data for the API
CAR_DATA = {
    "models": [
        {
            "id": 1,
            "name": "Velocity X-1",
            "type": "Sports Car",
            "description": "High-performance electric sports car with cutting-edge technology",
            "specs": {
                "power": "750 HP",
                "acceleration": "0-60 mph in 2.8s",
                "top_speed": "210 mph",
                "range": "400 miles",
                "battery": "100 kWh"
            },
            "color": "#ff3366"
        },
        {
            "id": 2,
            "name": "Titan GT",
            "type": "Luxury Sedan",
            "description": "Premium luxury sedan with autonomous driving capabilities",
            "specs": {
                "power": "500 HP",
                "acceleration": "0-60 mph in 3.5s",
                "top_speed": "180 mph",
                "range": "450 miles",
                "battery": "95 kWh"
            },
            "color": "#3366ff"
        }
    ],
    "parts": [
        {
            "id": "engine",
            "name": "Electric Motor",
            "description": "Dual-motor all-wheel drive system",
            "position": {"x": 0, "y": 0, "z": 1.5}
        },
        {
            "id": "battery",
            "name": "Battery Pack",
            "description": "High-capacity lithium-ion battery",
            "position": {"x": 0, "y": -0.5, "z": 0}
        },
        {
            "id": "chassis",
            "name": "Carbon Fiber Chassis",
            "description": "Lightweight reinforced structure",
            "position": {"x": 0, "y": 0, "z": 0}
        },
        {
            "id": "wheels",
            "name": "Performance Wheels",
            "description": "21-inch forged aluminum wheels",
            "position": {"x": 0, "y": -0.8, "z": 0}
        }
    ],
    "manufacturing": {
        "stages": [
            "Design & Engineering",
            "Frame Assembly",
            "Powertrain Integration",
            "Body Construction",
            "Paint & Finishing",
            "Quality Control",
            "Final Testing"
        ],
        "robotics": {
            "welding_robots": 45,
            "assembly_robots": 32,
            "painting_robots": 18,
            "inspection_systems": 12
        }
    }
}

@app.route('/')
def index():
    """Serve the main HTML page"""
    return send_from_directory('static', 'index.html')

@app.route('/api/cars')
def get_cars():
    """Get all car models"""
    return jsonify(CAR_DATA["models"])

@app.route('/api/cars/<int:car_id>')
def get_car(car_id):
    """Get specific car model by ID"""
    car = next((c for c in CAR_DATA["models"] if c["id"] == car_id), None)
    if car:
        return jsonify(car)
    return jsonify({"error": "Car not found"}), 404

@app.route('/api/parts')
def get_parts():
    """Get all car parts"""
    return jsonify(CAR_DATA["parts"])

@app.route('/api/manufacturing')
def get_manufacturing():
    """Get manufacturing information"""
    return jsonify(CAR_DATA["manufacturing"])

@app.route('/api/stats')
def get_stats():
    """Get production statistics"""
    stats = {
        "cars_produced_today": 247,
        "total_production": 125847,
        "efficiency_rate": 98.5,
        "active_robots": 107,
        "quality_score": 99.2
    }
    return jsonify(stats)

if __name__ == '__main__':
    # Ensure static directory exists
    os.makedirs('static', exist_ok=True)
    
    print("🚗 Starting 3D Car Production Website Server...")
    print("📍 Server running at: http://localhost:5000")
    print("🎨 3D Showroom ready!")
    
    app.run(debug=True, host='0.0.0.0', port=5000)
