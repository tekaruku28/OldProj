# TODO for Travel Record Project Update

## Backend
- [x] Update `backend/models/Record.js` to add fields:
  - fromCountry (string)
  - departureTime (datetime)
  - destination (string)
  - arrivalTime (datetime)
  - planeType (enum/string)
  - price (decimal)
- [x] Update `backend/routes/records.js` to handle CRUD operations with new fields.

## Frontend
- [ ] Update `frontend/app.js`:
  - Modify record loading and rendering to show new columns.
  - Update addRecord, editRecord, saveRecord to handle new fields.
  - Add booking tab/page shown after login.
- [ ] Update `frontend/index.html`:
  - Modify dashboard UI to show travel record table with specified columns.
  - Add booking tab/page UI.
- [ ] Update `frontend/style.css` if needed for new UI elements.

## Database
- [ ] Update database schema to reflect new Record model fields.

## Testing
- [ ] Test CRUD operations with new fields.
- [ ] Test login and redirection to booking page.
- [ ] Verify database updates correctly.
