
# Database Design – Station360

## Database
MongoDB

## ODM
Mongoose

## Collections

### 1. Stations
Stores railway station information.

### 2. Trains
Stores train names, numbers, types, sources and destinations.

### 3. Schedules
Stores train arrival and departure schedules.

### 4. Platforms
Stores platform information and descriptions.

### 5. TrainAssignments
Stores train and platform assignments.

### 6. Facilities
Stores station facilities and their details.

### 7. Routes
Stores railway connectivity information.

### 8. Announcements
Stores station notices and service announcements.

### 9. NearbyPlaces
Stores nearby services and locations.

### 10. EmergencyContacts
Stores verified emergency and assistance information.

### 11. Users
Stores registered user and administrator accounts.

### 12. Feedback
Stores passenger feedback.

### 13. Favorites
Stores user-favourite trains and preferences.

### 14. TrainStatusHistory
Stores historical train status information.

### 15. AuditLogs
Stores administrative activity records.

## Database Relationships

- A station can have multiple platforms.
- A train can have multiple scheduled stops.
- A schedule belongs to a train and a station.
- A platform can have multiple train assignments over time.
- Users can submit multiple feedback entries.
- Announcements can be associated with a station.

## Data Integrity

- Use unique identifiers.
- Validate incoming data.
- Store timestamps for updates.
- Record information sources.
- Distinguish scheduled information from live information.
