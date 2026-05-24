from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db, socketio
from app.models.post import Post
from app.models.user import User

posts_bp = Blueprint('posts', __name__)

@posts_bp.route('/', methods=['GET'])
def get_posts():
    locality = request.args.get('locality')
    category = request.args.get('category')
    query = Post.query
    if locality:
        query = query.filter(Post.locality.ilike(f'%{locality}%'))
    if category and category != 'All':
        query = query.filter_by(category=category)
    posts = query.order_by(Post.created_at.desc()).all()
    return jsonify([{
        'id': p.id,
        'title': p.title,
        'description': p.description,
        'category': p.category,
        'locality': p.locality,
        'upvotes': p.upvotes,
        'is_resolved': p.is_resolved,
        'ai_tag': p.ai_tag,
        'user_id': p.user_id,
        'user_name': p.author.name,
        'created_at': p.created_at.isoformat(),
    } for p in posts])

@posts_bp.route('/', methods=['POST'])
@jwt_required()
def create_post():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    data = request.get_json()
    post = Post(
        title=data['title'],
        description=data['description'],
        category=data['category'],
        locality=data.get('locality', user.locality),
        latitude=data.get('latitude', user.latitude),
        longitude=data.get('longitude', user.longitude),
        user_id=user_id,
    )
    db.session.add(post)
    db.session.commit()
    post_data = {
        'id': post.id,
        'title': post.title,
        'description': post.description,
        'category': post.category,
        'locality': post.locality,
        'upvotes': post.upvotes,
        'is_resolved': post.is_resolved,
        'ai_tag': post.ai_tag,
        'user_name': user.name,
        'created_at': post.created_at.isoformat(),
    }
    socketio.emit('new_post', post_data, room=post.locality)
    return jsonify(post_data), 201

@posts_bp.route('/<int:post_id>/upvote', methods=['POST'])
@jwt_required()
def upvote(post_id):
    post = Post.query.get_or_404(post_id)
    post.upvotes += 1
    db.session.commit()
    socketio.emit('upvote_update', {'post_id': post_id, 'upvotes': post.upvotes}, room=post.locality)
    return jsonify({'upvotes': post.upvotes})