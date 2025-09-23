# API Configuration

This file centralizes all API calls for the Learning Frontend application.

## Structure

The API configuration includes:

1. **Base URL Configuration**: Single source of truth for the backend URL
2. **Axios Instance**: Pre-configured with common settings like timeout and headers
3. **Interceptors**: For request/response handling and global error management
4. **Organized API Functions**: Grouped by feature for better maintainability

## Usage

### Import the API functions you need:

```javascript
import { authAPI, coursesAPI, materialsAPI, assignmentsAPI, evaluationsAPI } from '../api/api';
```

### Use the API functions instead of direct axios/fetch calls:

```javascript
// Instead of: axios.post('http://localhost:8080/check', credentials)
// Use: 
authAPI.login(credentials)

// Instead of: fetch('http://localhost:8080/api/courses')
// Use:
coursesAPI.getAll()
```

## Available API Functions

### Authentication (authAPI)
- `login(credentials)` - User login
- `register(userData)` - User registration

### Courses (coursesAPI)
- `getAll()` - Get all courses
- `create(courseData)` - Create new course
- `update(id, courseData)` - Update existing course
- `delete(id)` - Delete course

### Materials (materialsAPI)
- `getAll()` - Get all materials
- `create(materialData)` - Upload new material
- `update(id, materialData)` - Update material
- `delete(id)` - Delete material

### Assignments (assignmentsAPI)
- `getAll()` - Get all assignments
- `create(assignmentData)` - Create new assignment
- `update(id, assignmentData)` - Update assignment
- `delete(id)` - Delete assignment

### Evaluations (evaluationsAPI)
- `getAll()` - Get all evaluations
- `create(evaluationData)` - Create new evaluation
- `update(id, evaluationData)` - Update evaluation
- `delete(id)` - Delete evaluation

## Configuration

To change the base URL (e.g., for different environments), update the `BASE_URL` constant in `api.js`:

```javascript
const BASE_URL = 'http://localhost:8080'; // Development
// const BASE_URL = 'https://api.yourapp.com'; // Production
```

## Error Handling

The API configuration includes:
- Automatic timeout (10 seconds)
- Global error handling for 401 (unauthorized) responses
- Automatic logout on authentication errors

## Benefits

1. **Single Source of Truth**: All API endpoints defined in one place
2. **Easy Environment Switching**: Change base URL in one location
3. **Consistent Error Handling**: Global interceptors handle common scenarios
4. **Better Maintainability**: Organized by feature, easy to find and update
5. **Type Safety**: Clear function signatures for each endpoint
6. **Reusability**: Functions can be used across multiple components