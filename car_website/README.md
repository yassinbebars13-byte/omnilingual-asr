# 🚗 Velocity Motors - 3D Car Production Website

An immersive, futuristic 3D car production website featuring interactive 3D models, exploded views, particle effects, and a cyberpunk-luxury aesthetic.

## ✨ Features

### 🎨 Visual Design
- **Cyberpunk-Luxury Aesthetic**: Metallic silvers, electric blues, and fiery reds
- **Neon-lit Environment**: Factory floor with holographic elements
- **Ray-traced Lighting**: Realistic lighting with multiple colored spotlights
- **Smooth Animations**: GSAP-powered transitions and effects

### 🎮 Interactive 3D Features
- **Rotating 3D Car Model**: Fully interactive sports car in virtual showroom
- **Exploded View**: Animated disassembly showing all car parts
- **Blueprint Mode**: Wireframe view with holographic effect
- **Interactive Parts**: Click on car parts to see specifications
- **Particle Effects**: Dynamic particle system simulating factory environment
- **Camera Controls**: Drag to rotate, scroll to zoom, full orbit controls

### 📱 Responsive Design
- Mobile-friendly interface
- Touch controls for mobile devices
- Adaptive layouts for all screen sizes

### 🔧 Technology Stack
- **Backend**: Python Flask with RESTful API
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **3D Engine**: Three.js with WebGL
- **Animations**: GSAP (GreenSock Animation Platform)
- **Fonts**: Google Fonts (Orbitron, Rajdhani)

## 🚀 Installation

### Prerequisites
- Python 3.10 or higher
- pip (Python package manager)

### Setup

1. **Install Python dependencies**:
```bash
cd car_website
pip install -r requirements.txt
```

2. **Run the Flask server**:
```bash
python app.py
```

3. **Open in browser**:
Navigate to `http://localhost:5000`

## 📁 Project Structure

```
car_website/
├── app.py                 # Flask backend server
├── requirements.txt       # Python dependencies
├── README.md             # This file
└── static/               # Frontend assets
    ├── index.html        # Main HTML page
    ├── styles.css        # Cyberpunk-luxury styling
    └── app.js            # Three.js 3D application
```

## 🎯 API Endpoints

- `GET /` - Main website page
- `GET /api/cars` - Get all car models
- `GET /api/cars/<id>` - Get specific car model
- `GET /api/parts` - Get all car parts
- `GET /api/manufacturing` - Get manufacturing information
- `GET /api/stats` - Get production statistics

## 🎮 User Controls

- **Mouse Drag**: Rotate the 3D car model
- **Mouse Scroll**: Zoom in/out
- **Click Parts**: View part specifications
- **Explore Assembly Button**: Toggle exploded view
- **View Blueprints Button**: Toggle wireframe mode

## 🎨 Color Palette

- **Primary**: `#00d9ff` (Electric Blue)
- **Secondary**: `#ff3366` (Fiery Red)
- **Accent**: `#9d4edd` (Purple)
- **Background Dark**: `#0a0e27`
- **Background Darker**: `#050814`

## 🌟 Key Features Explained

### Exploded View
Click "Explore Assembly" to see the car disassemble into its component parts:
- Carbon fiber chassis
- Electric motor (750HP dual-motor system)
- Battery pack (100kWh lithium-ion)
- Performance wheels (21" forged aluminum)
- Aerodynamic cabin

### Blueprint Mode
Click "View Blueprints" to see a holographic wireframe view of the car, perfect for understanding the technical structure.

### Interactive Parts
Click on any car part to see detailed specifications in the info panel on the right side of the screen.

### Particle System
Dynamic particles simulate a high-tech factory environment with floating elements and ambient effects.

## 🔧 Customization

### Changing Car Colors
Edit the color values in `static/app.js`:
```javascript
const bodyMaterial = new THREE.MeshStandardMaterial({
    color: 0xff3366,  // Change this hex value
    // ...
});
```

### Adding New Car Models
Add new car data to the `CAR_DATA` dictionary in `app.py`:
```python
CAR_DATA = {
    "models": [
        {
            "id": 3,
            "name": "Your Car Name",
            "type": "Car Type",
            # ... more properties
        }
    ]
}
```

## 🐛 Troubleshooting

### Port Already in Use
If port 5000 is already in use, change it in `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```

### 3D Model Not Loading
- Ensure you have a modern browser with WebGL support (Chrome, Firefox, Edge)
- Check browser console for JavaScript errors
- Verify Three.js CDN is accessible

### Performance Issues
- Reduce particle count in `createParticles()` method
- Lower shadow map resolution in `setupLighting()` method
- Disable shadows for better performance on older hardware

## 📊 Performance

- **Target FPS**: 60fps on modern hardware
- **Particle Count**: 500 ambient particles + 1000 background stars
- **Shadow Quality**: 2048x2048 shadow maps
- **Optimizations**: Damped controls, efficient rendering loop

## 🎓 Technologies Used

- **Three.js**: 3D graphics library for WebGL
- **GSAP**: Professional-grade animation library
- **Flask**: Lightweight Python web framework
- **Flask-CORS**: Cross-Origin Resource Sharing support

## 📝 License

This project is created for demonstration purposes.

## 🤝 Contributing

Feel free to fork, modify, and enhance this project!

## 📧 Contact

For questions or feedback about this 3D car production website, please reach out!

---

**Built with ❤️ using Python, Three.js, and modern web technologies**
