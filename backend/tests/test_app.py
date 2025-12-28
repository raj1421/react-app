import pytest
from app import app

@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

def test_public_endpoint(client):
    response = client.get('/api/public')
    assert response.status_code == 200
    assert b'public endpoint' in response.data

def test_protected_endpoint_without_auth(client):
    response = client.get('/api/protected')
    assert response.status_code == 401