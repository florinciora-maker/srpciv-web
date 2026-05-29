import requests
import json
from datetime import datetime

# Backend URL from frontend/.env
BACKEND_URL = "https://civgor-proto.preview.emergentagent.com/api"

def test_rezervari_post():
    """Test POST /api/rezervari endpoint"""
    print("\n" + "="*80)
    print("Testing POST /api/rezervari")
    print("="*80)
    
    # Prepare test data according to contracts.md
    test_data = {
        "serviceType": "Înmatriculare / Transcriere auto",
        "lastName": "Popescu",
        "firstName": "Ion",
        "cnp": "1234567890123",
        "email": "ion.popescu@exemplu.ro",
        "date": "2026-06-15"
    }
    
    print(f"\nRequest URL: {BACKEND_URL}/rezervari")
    print(f"Request Body: {json.dumps(test_data, indent=2, ensure_ascii=False)}")
    
    try:
        response = requests.post(
            f"{BACKEND_URL}/rezervari",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"\nResponse Status Code: {response.status_code}")
        print(f"Response Body: {json.dumps(response.json(), indent=2, ensure_ascii=False)}")
        
        if response.status_code == 200:
            data = response.json()
            
            # Validate response structure
            required_fields = ["id", "serviceType", "lastName", "firstName", "cnp", "email", "date", "created_at"]
            missing_fields = [field for field in required_fields if field not in data]
            
            if missing_fields:
                print(f"\n❌ FAILED: Missing required fields: {missing_fields}")
                return False, None
            
            # Validate data matches request
            for key in test_data:
                if data[key] != test_data[key]:
                    print(f"\n❌ FAILED: Field '{key}' mismatch. Expected: {test_data[key]}, Got: {data[key]}")
                    return False, None
            
            # Validate id is a valid UUID
            if not data["id"] or len(data["id"]) < 10:
                print(f"\n❌ FAILED: Invalid ID format: {data['id']}")
                return False, None
            
            # Validate created_at is present
            if not data["created_at"]:
                print(f"\n❌ FAILED: created_at is missing or empty")
                return False, None
            
            print("\n✅ POST /api/rezervari - SUCCESS")
            print(f"   - Reservation created with ID: {data['id']}")
            print(f"   - All required fields present")
            print(f"   - Data matches request")
            return True, data["id"]
        else:
            print(f"\n❌ FAILED: Expected status 200, got {response.status_code}")
            return False, None
            
    except requests.exceptions.RequestException as e:
        print(f"\n❌ FAILED: Request error - {str(e)}")
        return False, None
    except json.JSONDecodeError as e:
        print(f"\n❌ FAILED: Invalid JSON response - {str(e)}")
        return False, None
    except Exception as e:
        print(f"\n❌ FAILED: Unexpected error - {str(e)}")
        return False, None


def test_rezervari_get(expected_id=None):
    """Test GET /api/rezervari endpoint"""
    print("\n" + "="*80)
    print("Testing GET /api/rezervari")
    print("="*80)
    
    print(f"\nRequest URL: {BACKEND_URL}/rezervari")
    
    try:
        response = requests.get(
            f"{BACKEND_URL}/rezervari",
            timeout=10
        )
        
        print(f"\nResponse Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response: Retrieved {len(data)} reservation(s)")
            
            if not isinstance(data, list):
                print(f"\n❌ FAILED: Expected list response, got {type(data)}")
                return False
            
            if len(data) == 0:
                print("\n⚠️  WARNING: No reservations found in database")
                print("   This might be expected if database is empty")
                return True
            
            # Display first reservation as sample
            print(f"\nSample reservation (first item):")
            print(json.dumps(data[0], indent=2, ensure_ascii=False))
            
            # If we have an expected_id from POST, verify it exists
            if expected_id:
                found = any(r.get("id") == expected_id for r in data)
                if found:
                    print(f"\n✅ Verified: Reservation with ID {expected_id} found in list")
                else:
                    print(f"\n❌ FAILED: Reservation with ID {expected_id} NOT found in list")
                    return False
            
            # Validate structure of all reservations
            required_fields = ["id", "serviceType", "lastName", "firstName", "cnp", "email", "date", "created_at"]
            for idx, reservation in enumerate(data):
                missing_fields = [field for field in required_fields if field not in reservation]
                if missing_fields:
                    print(f"\n❌ FAILED: Reservation at index {idx} missing fields: {missing_fields}")
                    return False
            
            print("\n✅ GET /api/rezervari - SUCCESS")
            print(f"   - Retrieved {len(data)} reservation(s)")
            print(f"   - All reservations have required fields")
            if expected_id:
                print(f"   - Verified newly created reservation exists")
            return True
        else:
            print(f"\n❌ FAILED: Expected status 200, got {response.status_code}")
            print(f"Response Body: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"\n❌ FAILED: Request error - {str(e)}")
        return False
    except json.JSONDecodeError as e:
        print(f"\n❌ FAILED: Invalid JSON response - {str(e)}")
        return False
    except Exception as e:
        print(f"\n❌ FAILED: Unexpected error - {str(e)}")
        return False


def run_all_tests():
    """Run all rezervari endpoint tests"""
    print("\n" + "="*80)
    print("BACKEND API TESTING - /api/rezervari Endpoints")
    print("="*80)
    print(f"Backend URL: {BACKEND_URL}")
    print(f"Test Time: {datetime.now().isoformat()}")
    
    results = {
        "POST /api/rezervari": False,
        "GET /api/rezervari": False
    }
    
    # Test POST endpoint
    post_success, reservation_id = test_rezervari_post()
    results["POST /api/rezervari"] = post_success
    
    # Test GET endpoint (with verification of POST if successful)
    get_success = test_rezervari_get(expected_id=reservation_id if post_success else None)
    results["GET /api/rezervari"] = get_success
    
    # Summary
    print("\n" + "="*80)
    print("TEST SUMMARY")
    print("="*80)
    for test_name, success in results.items():
        status = "✅ PASSED" if success else "❌ FAILED"
        print(f"{test_name}: {status}")
    
    all_passed = all(results.values())
    print("\n" + "="*80)
    if all_passed:
        print("OVERALL RESULT: ✅ ALL TESTS PASSED")
    else:
        print("OVERALL RESULT: ❌ SOME TESTS FAILED")
    print("="*80 + "\n")
    
    return all_passed


if __name__ == "__main__":
    run_all_tests()
