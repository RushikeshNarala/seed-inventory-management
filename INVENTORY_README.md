# Seed Inventory Management System

A comprehensive web-based inventory management system for tracking daily seed purchases from local farmers. Perfect for seed trading businesses that need to maintain detailed records of their transactions.

## 🌟 Features

### 📊 **Dashboard Statistics**
- Total number of purchases
- Total weight purchased (in kg)
- Total value of all purchases (₹)
- Number of unique farmers

### 📝 **Purchase Entry Form**
- **Date**: Purchase date (defaults to today)
- **Seed Type**: Paddy, Maize, Peanut, Turmeric, or Other
- **Farmer Details**: Name, phone number, village
- **Purchase Details**: Weight (kg), number of bags, rate per kg
- **Auto-calculation**: Total amount calculated automatically
- **Notes**: Additional information about the purchase

### 📋 **Purchase History Table**
- Complete list of all purchases
- Search functionality (by farmer name, village, seed type, phone)
- Filter by seed type and date
- Pagination for large datasets
- Edit and delete functionality
- Responsive design for mobile devices

### 🔧 **Data Management**
- **Edit Purchases**: Modify any purchase record
- **Delete Purchases**: Remove records with confirmation
- **Data Validation**: Ensures all required fields are filled
- **Local Storage**: Data saved in browser (no server needed)

### 📤 **Export Features**
- **CSV Export**: Download purchase data as CSV file
- **PDF Export**: Generate PDF reports
- **Print Support**: Print-friendly layout

## 🚀 How to Use

### 1. **Adding a New Purchase**
1. Open `inventory.html` in your browser
2. Fill in the purchase form:
   - Select the purchase date
   - Choose seed type (Paddy, Maize, Peanut, Turmeric)
   - Enter farmer's name and phone number
   - Specify village name
   - Enter weight in kg and number of bags
   - Set the rate per kg (total calculates automatically)
   - Add any notes if needed
3. Click "Save Purchase"

### 2. **Viewing Purchase History**
- All purchases are displayed in the table below the form
- Use the search box to find specific purchases
- Filter by seed type or date using the dropdown menus
- Navigate through pages if you have many records

### 3. **Editing a Purchase**
1. Click the edit button (pencil icon) next to any purchase
2. Modify the details in the popup form
3. Click "Update Purchase" to save changes

### 4. **Deleting a Purchase**
1. Click the delete button (trash icon) next to any purchase
2. Confirm the deletion in the popup dialog
3. The record will be permanently removed

### 5. **Exporting Data**
- **CSV Export**: Click "Export CSV" to download all visible records
- **PDF Export**: Click "Export PDF" to generate a PDF report
- **Print**: Use browser print function (Ctrl+P) for print-friendly layout

## 📱 Mobile-Friendly Design

The system is fully responsive and works great on:
- Desktop computers
- Tablets
- Mobile phones

All features are accessible on mobile devices with touch-friendly buttons and optimized layouts.

## 💾 Data Storage

- **Local Storage**: All data is stored in your browser's local storage
- **No Internet Required**: Works completely offline
- **Data Persistence**: Data remains even after closing the browser
- **Backup**: Export CSV files as backup

## 🔒 Data Security

- **Client-side Only**: No data is sent to external servers
- **Local Storage**: Data stays on your device
- **No Registration**: No accounts or passwords needed
- **Privacy**: Your business data remains private

## 🛠️ Technical Details

### Files Included:
- `inventory.html` - Main application page
- `inventory-styles.css` - Styling and responsive design
- `inventory.js` - All functionality and data management

### Browser Compatibility:
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

### Data Structure:
Each purchase record contains:
```javascript
{
    id: "unique_id",
    date: "2024-01-15",
    seedType: "Paddy",
    farmerName: "Farmer Name",
    farmerPhone: "9876543210",
    village: "Village Name",
    weight: 500.5,
    bags: 25,
    rate: 45.00,
    totalAmount: 22522.50,
    notes: "Additional notes",
    createdAt: "2024-01-15T10:00:00.000Z"
}
```

## 📈 Business Benefits

### For Daily Operations:
- **Quick Entry**: Fast form filling with auto-calculations
- **Instant Search**: Find any purchase in seconds
- **Accurate Records**: No manual calculation errors
- **Mobile Access**: Use on phone while in the field

### For Business Analysis:
- **Total Statistics**: See overall business performance
- **Farmer Tracking**: Know how much you buy from each farmer
- **Seed Type Analysis**: Track which seeds are most popular
- **Financial Reports**: Export data for accounting

### For Compliance:
- **Complete Records**: Maintain detailed transaction history
- **Export Capability**: Generate reports for authorities
- **Audit Trail**: Track all changes and modifications

## 🎯 Perfect For:

- **Seed Traders**: Track daily purchases from farmers
- **Agricultural Businesses**: Manage seed inventory
- **Rural Entrepreneurs**: Simple, offline-capable system
- **Small to Medium Businesses**: No complex setup required

## 🔄 Integration with Main Website

The inventory system is integrated with your main business website:
- Accessible via "Inventory" link in navigation
- Consistent design and branding
- Seamless user experience

## 💡 Tips for Best Use

1. **Regular Backups**: Export CSV files regularly as backup
2. **Consistent Naming**: Use consistent farmer names and village names
3. **Detailed Notes**: Add notes for quality, payment terms, etc.
4. **Mobile Usage**: Use on phone while visiting farmers
5. **Regular Updates**: Keep the system updated with daily purchases

## 🆘 Troubleshooting

### Data Not Saving:
- Check if browser supports local storage
- Try refreshing the page
- Clear browser cache if needed

### Export Not Working:
- Ensure browser allows downloads
- Check if any antivirus is blocking downloads
- Try different browser if issues persist

### Mobile Issues:
- Use landscape mode for better table view
- Ensure mobile browser is updated
- Try accessing via desktop if mobile has issues

---

**Start managing your seed inventory efficiently today!** 🌱










