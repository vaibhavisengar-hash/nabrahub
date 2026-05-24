from flask import Blueprint, request, jsonify
import requests

location_bp = Blueprint('location', __name__)

@location_bp.route('/reverse-geocode', methods=['GET'])
def reverse_geocode():
    lat = request.args.get('lat')
    lon = request.args.get('lon')
    url = f'https://nominatim.openstreetmap.org/reverse?lat={lat}&lon={lon}&format=json'
    headers = {'User-Agent': 'NabraHub/1.0'}
    response = requests.get(url, headers=headers)
    data = response.json()
    address = data.get('address', {})
    locality = (
        address.get('suburb') or
        address.get('neighbourhood') or
        address.get('village') or
        address.get('town') or
        address.get('city') or
        'Unknown Area'
    )
    city = address.get('city') or address.get('town') or ''
    return jsonify({'locality': locality, 'city': city, 'full': data.get('display_name', '')})