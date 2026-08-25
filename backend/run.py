#!/usr/bin/env python3
"""
Startup script for the Flask backend
"""

import os
import sys
from app import app
from config import Config

def main():
    """Main function to run the Flask application"""
    
    # Set configuration
    app.config.from_object(Config)
    
    # Get port from environment or use default
    port = int(os.environ.get('PORT', 5000))
    
    # Get host from environment or use default
    host = os.environ.get('HOST', '0.0.0.0')
    
    print(f"Starting Flask backend on {host}:{port}")
    print("Press Ctrl+C to stop the server")
    
    # Run the application
    app.run(
        host=host,
        port=port,
        debug=Config.DEBUG
    )

if __name__ == '__main__':
    main()
