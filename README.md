# 🌱 Seed Inventory Management System

A modern React.js application for managing daily seed purchases from local farmers. Built with React hooks, localStorage for data persistence, and a beautiful responsive UI.

## ✨ Features

### 📊 Dashboard Statistics
- **Total Purchases**: Track number of purchases made
- **Total Weight**: Sum of all seed weights in kg
- **Total Value**: Total monetary value of all purchases
- **Unique Farmers**: Count of different farmers

### 📝 Purchase Management
- **Add New Purchases**: Complete form with all required fields
- **Auto-calculations**: 
  - Total Weight = (Bags × 50kg) + Loose Weight
  - Total Amount = Total Weight × Rate per kg
- **Real-time Updates**: Calculations update as you type
- **Form Validation**: Ensures all required fields are filled

### 🔍 Search & Filter
- **Search**: Find purchases by farmer name, village, or seed type
- **Filter by Seed Type**: Paddy, Maize, Peanut, Turmeric, Other
- **Filter by Date**: View purchases from specific dates

### 📋 Purchase History
- **Complete Table View**: All purchase details in organized columns
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Delete Functionality**: Remove unwanted entries
- **Data Persistence**: All data saved in browser localStorage

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📱 How to Use

### Adding a New Purchase

1. **Fill in the required fields:**
   - **Purchase Date**: Select the date of purchase
   - **Farmer Name**: Enter the farmer's full name
   - **Village**: Enter the village name
   - **Seed Type**: Select from dropdown (Paddy, Maize, Peanut, Turmeric, Other)
   - **Farmer Phone**: Optional phone number
   - **Account Number**: Optional bank account number
   - **IFSC Code**: Optional bank IFSC code
   - **Number of Full Bags**: Enter number of 50kg bags
   - **Additional Loose Weight**: Enter additional weight in kg
   - **Rate per kg**: Enter the rate in ₹ per kg

2. **Watch the auto-calculations:**
   - **Total Weight** automatically calculates: (Bags × 50) + Loose Weight
   - **Total Amount** automatically calculates: Total Weight × Rate

3. **Add optional notes** if needed

4. **Click "Save Purchase"** to add to your inventory

### Viewing Purchase History

- **Search**: Use the search box to find specific purchases
- **Filter**: Use the dropdown and date picker to filter results
- **View Details**: All purchase information is displayed in the table
- **Delete**: Click the trash icon to remove a purchase

## 🛠️ Technical Details

### Built With
- **React 18**: Modern React with hooks
- **CSS3**: Custom styling with responsive design
- **localStorage**: Client-side data persistence
- **Font Awesome**: Icons for better UX

### Key Components
- **App.js**: Main application component
- **useState**: State management for form data and purchases
- **useEffect**: Side effects for calculations and localStorage
- **Responsive CSS**: Mobile-first design approach

### Data Structure
```javascript
{
  id: "unique_id",
  date: "2024-01-15",
  seedType: "Paddy",
  farmerName: "John Doe",
  farmerPhone: "9876543210",
  accountNumber: "1234567890",
  ifscCode: "SBIN0001234",
  village: "Village Name",
  bags: 10,
  looseWeight: 5.5,
  totalWeight: 505.5,
  rate: 45.00,
  totalAmount: 22747.50,
  notes: "Optional notes",
  createdAt: "2024-01-15T10:30:00.000Z"
}
```

## 📊 Business Logic

### Weight Calculation
- **Full Bags**: Each bag = 50 kg
- **Loose Weight**: Additional weight in kg
- **Total Weight**: (Number of Bags × 50) + Loose Weight

### Amount Calculation
- **Rate**: Price per kg in ₹
- **Total Amount**: Total Weight × Rate per kg

### Validation Rules
- All fields except phone number are required
- Bags, loose weight, and rate must be positive numbers
- Phone number must be at least 10 digits if provided

## 🎨 UI/UX Features

### Design Principles
- **Clean & Modern**: Professional appearance
- **Responsive**: Works on all device sizes
- **Intuitive**: Easy to understand and use
- **Accessible**: Good contrast and readable fonts

### Color Scheme
- **Primary Green**: #4a7c59 (Professional agricultural theme)
- **Dark Green**: #2d5a27 (Accent color)
- **Light Background**: #f8f9fa (Easy on eyes)
- **White Cards**: Clean, organized appearance

## 📱 Mobile Responsiveness

The application is fully responsive and optimized for:
- **Desktop**: Full feature set with side-by-side layout
- **Tablet**: Adjusted spacing and layout
- **Mobile**: Single column layout with touch-friendly buttons

## 🔧 Customization

### Adding New Seed Types
Edit the `seedType` options in `App.js`:
```javascript
<option value="NewSeedType">New Seed Type</option>
```

### Changing Colors
Modify the CSS variables in `App.css`:
```css
--primary-color: #4a7c59;
--secondary-color: #2d5a27;
```

### Adding New Fields
1. Add to the form state in `App.js`
2. Add form input in the JSX
3. Update the data structure and validation

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy Options
- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use the `gh-pages` package
- **Any Static Host**: Upload the `build` folder

## 📈 Future Enhancements

Potential features to add:
- **Export to Excel/PDF**: Download purchase reports
- **Backup/Restore**: Import/export data functionality
- **Multiple Users**: User authentication system
- **Advanced Analytics**: Charts and graphs
- **Offline Support**: Service worker for offline access
- **Database Integration**: Connect to a real database

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you encounter any issues or have questions:
1. Check the browser console for errors
2. Ensure all required fields are filled
3. Try refreshing the page
4. Clear browser cache if needed

---

**Built with ❤️ for agricultural businesses**
