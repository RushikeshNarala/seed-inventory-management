// Global variables
let purchases = JSON.parse(localStorage.getItem('seedPurchases')) || [];
let currentPage = 1;
let itemsPerPage = 10;
let filteredPurchases = [...purchases];

// DOM elements
const purchaseForm = document.getElementById('purchaseForm');
const purchaseTableBody = document.getElementById('purchaseTableBody');
const searchInput = document.getElementById('searchInput');
const filterSeedType = document.getElementById('filterSeedType');
const filterDate = document.getElementById('filterDate');
const editModal = document.getElementById('editModal');
const deleteModal = document.getElementById('deleteModal');
const editForm = document.getElementById('editForm');
const confirmDeleteBtn = document.getElementById('confirmDelete');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    updateStats();
    renderTable();
});

// Initialize the application
function initializeApp() {
    // Set today's date as default
    const today = new Date().toISOString().split('T')[0];
    const dateField = document.getElementById('date');
    if (dateField) {
        dateField.value = today;
    }
    
    // Set default values for calculated fields
    const totalWeightField = document.getElementById('totalWeight');
    const totalAmountField = document.getElementById('totalAmount');
    
    console.log('Initializing calculated fields...');
    console.log('Total Weight field element:', totalWeightField);
    console.log('Total Amount field element:', totalAmountField);
    
    if (totalWeightField) {
        totalWeightField.value = '0.00';
        totalWeightField.style.backgroundColor = '#e8f5e8';
        totalWeightField.style.borderColor = '#4a7c59';
        console.log('Total Weight field initialized with 0.00');
    } else {
        console.error('Total Weight field not found during initialization!');
    }
    
    if (totalAmountField) {
        totalAmountField.value = '0.00';
        totalAmountField.style.backgroundColor = '#e8f5e8';
        totalAmountField.style.borderColor = '#4a7c59';
        console.log('Total Amount field initialized with 0.00');
    } else {
        console.error('Total Amount field not found during initialization!');
    }
    
    // Load existing data
    loadPurchases();
}

// Setup event listeners
function setupEventListeners() {
    // Form submission
    purchaseForm.addEventListener('submit', handleFormSubmit);
    
    // Auto-calculate total weight when bags or loose weight changes
    const bagsField = document.getElementById('bags');
    const looseWeightField = document.getElementById('looseWeight');
    const rateField = document.getElementById('rate');
    
    if (bagsField) {
        bagsField.addEventListener('input', calculateWeight);
        console.log('Bags field event listener added');
    } else {
        console.error('Bags field not found!');
    }
    
    if (looseWeightField) {
        looseWeightField.addEventListener('input', calculateWeight);
        console.log('Loose Weight field event listener added');
    } else {
        console.error('Loose Weight field not found!');
    }
    
    // Auto-calculate total amount when rate changes
    if (rateField) {
        rateField.addEventListener('input', calculateAmount);
        console.log('Rate field event listener added');
    } else {
        console.error('Rate field not found!');
    }
    
    // Search and filter
    searchInput.addEventListener('input', handleSearch);
    filterSeedType.addEventListener('change', handleFilter);
    filterDate.addEventListener('change', handleFilter);
    
    // Pagination
    document.getElementById('prevPage').addEventListener('click', () => changePage(-1));
    document.getElementById('nextPage').addEventListener('click', () => changePage(1));
    
    // Export buttons
    document.getElementById('exportCSV').addEventListener('click', exportToCSV);
    document.getElementById('exportPDF').addEventListener('click', exportToPDF);
    
    // Modal events
    setupModalEvents();
    
    // Mobile navigation
    setupMobileNavigation();
}



// Calculate total weight when bags or loose weight changes
function calculateWeight() {
    const bagsField = document.getElementById('bags');
    const looseWeightField = document.getElementById('looseWeight');
    const totalWeightField = document.getElementById('totalWeight');
    
    const bags = parseInt(bagsField?.value) || 0;
    const looseWeight = parseFloat(looseWeightField?.value) || 0;
    
    // Calculate total weight: (Bags × 50) + Loose Weight
    const totalWeight = (bags * 50) + looseWeight;
    
    // Update total weight field
    if (totalWeightField) {
        totalWeightField.value = totalWeight.toFixed(2);
        totalWeightField.style.backgroundColor = '#e8f5e8';
        totalWeightField.style.borderColor = '#4a7c59';
        totalWeightField.style.color = '#2d5a27';
        totalWeightField.style.fontWeight = 'bold';
    } else {
        console.error('Total Weight field not found!');
    }
    
    // Also calculate amount if rate is already entered
    calculateAmount();
}

// Calculate total amount when rate changes
function calculateAmount() {
    const totalWeight = parseFloat(document.getElementById('totalWeight').value) || 0;
    const rate = parseFloat(document.getElementById('rate').value) || 0;
    
    // Calculate total amount: Total Weight × Rate
    const totalAmount = totalWeight * rate;
    
    // Update total amount field
    const totalAmountField = document.getElementById('totalAmount');
    if (totalAmountField) {
        totalAmountField.value = totalAmount.toFixed(2);
        totalAmountField.style.backgroundColor = '#e8f5e8';
        totalAmountField.style.borderColor = '#4a7c59';
        totalAmountField.style.color = '#2d5a27';
        totalAmountField.style.fontWeight = 'bold';
    } else {
        console.error('Total Amount field not found!');
    }
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    console.log('Form submitted!');
    
    const formData = new FormData(purchaseForm);
    const purchaseData = {
        id: Date.now().toString(),
        date: formData.get('date'),
        seedType: formData.get('seedType'),
        farmerName: formData.get('farmerName'),
        farmerPhone: formData.get('farmerPhone'),
        village: formData.get('village'),
        bags: parseInt(formData.get('bags')),
        looseWeight: parseFloat(formData.get('looseWeight')),
        totalWeight: parseFloat(formData.get('totalWeight')),
        rate: parseFloat(formData.get('rate')),
        totalAmount: parseFloat(formData.get('totalAmount')),
        notes: formData.get('notes'),
        createdAt: new Date().toISOString()
    };
    
    console.log('Purchase data:', purchaseData);
    
    // Validate data
    if (!validatePurchaseData(purchaseData)) {
        console.log('Validation failed');
        return;
    }
    
    console.log('Validation passed, adding to purchases array');
    
    // Add to purchases array
    purchases.unshift(purchaseData);
    console.log('Purchase added to array. Total purchases:', purchases.length);
    
    // Save to localStorage
    savePurchases();
    console.log('Saved to localStorage');
    
    // Update UI
    updateStats();
    renderTable();
    
    // Reset form
    purchaseForm.reset();
    document.getElementById('date').value = new Date().toISOString().split('T')[0];
    
    // Clear calculated fields
    document.getElementById('totalWeight').value = '0.00';
    document.getElementById('totalAmount').value = '0.00';
    
    // Show success message
    showMessage('Purchase added successfully!', 'success');
}

// Validate purchase data
function validatePurchaseData(data) {
    console.log('Validating data:', data);
    
    if (!data.date || !data.seedType || !data.farmerName || 
        !data.village || data.bags === undefined || data.bags === null || data.looseWeight === undefined || data.looseWeight === null || !data.rate) {
        console.log('Missing required fields');
        showMessage('Please fill in all required fields.', 'error');
        return false;
    }
    
    if (data.bags < 0 || data.looseWeight < 0 || data.rate <= 0) {
        console.log('Invalid values');
        showMessage('Bags, loose weight, and rate must be valid values.', 'error');
        return false;
    }
    
    if (data.farmerPhone && data.farmerPhone.length < 10) {
        console.log('Invalid phone number');
        showMessage('Please enter a valid phone number or leave it empty.', 'error');
        return false;
    }
    
    console.log('Validation passed');
    return true;
}

// Handle search
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    filterPurchases();
}

// Handle filter
function handleFilter() {
    filterPurchases();
}

// Filter purchases based on search and filter criteria
function filterPurchases() {
    const searchTerm = searchInput.value.toLowerCase();
    const seedTypeFilter = filterSeedType.value;
    const dateFilter = filterDate.value;
    
    filteredPurchases = purchases.filter(purchase => {
        const matchesSearch = !searchTerm || 
            purchase.farmerName.toLowerCase().includes(searchTerm) ||
            purchase.village.toLowerCase().includes(searchTerm) ||
            purchase.seedType.toLowerCase().includes(searchTerm) ||
            (purchase.farmerPhone && purchase.farmerPhone.includes(searchTerm));
        
        const matchesSeedType = !seedTypeFilter || purchase.seedType === seedTypeFilter;
        const matchesDate = !dateFilter || purchase.date === dateFilter;
        
        return matchesSearch && matchesSeedType && matchesDate;
    });
    
    currentPage = 1;
    renderTable();
}

// Render the purchase table
function renderTable() {
    console.log('Rendering table...');
    console.log('Total purchases:', purchases.length);
    console.log('Filtered purchases:', filteredPurchases.length);
    
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pagePurchases = filteredPurchases.slice(startIndex, endIndex);
    
    console.log('Page purchases:', pagePurchases.length);
    
    if (pagePurchases.length === 0) {
        purchaseTableBody.innerHTML = `
            <tr>
                <td colspan="11" class="empty-state">
                    <i class="fas fa-inbox"></i>
                    <h3>No purchases found</h3>
                    <p>Add your first purchase using the form above.</p>
                </td>
            </tr>
        `;
    } else {
        purchaseTableBody.innerHTML = pagePurchases.map(purchase => `
            <tr>
                <td>${formatDate(purchase.date)}</td>
                <td>${purchase.farmerName}</td>
                <td>${purchase.village}</td>
                <td><span class="seed-type-badge">${purchase.seedType}</span></td>
                <td>${purchase.farmerPhone || '-'}</td>
                <td>${purchase.bags}</td>
                <td>${purchase.looseWeight.toFixed(2)} kg</td>
                <td><strong>${purchase.totalWeight.toFixed(2)} kg</strong></td>
                <td>₹${purchase.rate.toFixed(2)}</td>
                <td><strong>₹${purchase.totalAmount.toFixed(2)}</strong></td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn edit-btn" onclick="editPurchase('${purchase.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete-btn" onclick="deletePurchase('${purchase.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }
    
    updatePagination();
}

// Update pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredPurchases.length / itemsPerPage);
    const pageInfo = document.getElementById('pageInfo');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
    
    if (totalPages === 0) {
        pageInfo.textContent = 'No pages';
        prevBtn.disabled = true;
        nextBtn.disabled = true;
    }
}

// Change page
function changePage(direction) {
    const totalPages = Math.ceil(filteredPurchases.length / itemsPerPage);
    const newPage = currentPage + direction;
    
    if (newPage >= 1 && newPage <= totalPages) {
        currentPage = newPage;
        renderTable();
    }
}

// Edit purchase
function editPurchase(id) {
    const purchase = purchases.find(p => p.id === id);
    if (!purchase) return;
    
    // Populate edit form
    document.getElementById('editId').value = purchase.id;
    document.getElementById('editDate').value = purchase.date;
    document.getElementById('editSeedType').value = purchase.seedType;
    document.getElementById('editFarmerName').value = purchase.farmerName;
    document.getElementById('editFarmerPhone').value = purchase.farmerPhone;
    document.getElementById('editVillage').value = purchase.village;
    document.getElementById('editBags').value = purchase.bags;
    document.getElementById('editLooseWeight').value = purchase.looseWeight;
    document.getElementById('editTotalWeight').value = purchase.totalWeight;
    document.getElementById('editRate').value = purchase.rate;
    document.getElementById('editTotalAmount').value = purchase.totalAmount;
    document.getElementById('editNotes').value = purchase.notes || '';
    
    // Show modal
    editModal.style.display = 'block';
}

// Delete purchase
function deletePurchase(id) {
    const purchase = purchases.find(p => p.id === id);
    if (!purchase) return;
    
    // Store the ID for confirmation
    confirmDeleteBtn.dataset.purchaseId = id;
    
    // Show delete modal
    deleteModal.style.display = 'block';
}

// Setup modal events
function setupModalEvents() {
    // Edit form submission
    editForm.addEventListener('submit', handleEditSubmit);
    
    // Delete confirmation
    confirmDeleteBtn.addEventListener('click', handleDeleteConfirm);
    
    // Close modals
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
    
    // Auto-calculate total weight in edit form
    document.getElementById('editBags').addEventListener('input', calculateEditWeight);
    document.getElementById('editLooseWeight').addEventListener('input', calculateEditWeight);
    
    // Auto-calculate total amount in edit form
    document.getElementById('editRate').addEventListener('input', calculateEditAmount);
}

// Calculate total weight in edit form
function calculateEditWeight() {
    const bags = parseInt(document.getElementById('editBags').value) || 0;
    const looseWeight = parseFloat(document.getElementById('editLooseWeight').value) || 0;
    
    // Calculate total weight: (Bags × 50) + Loose Weight
    const totalWeight = (bags * 50) + looseWeight;
    
    // Update total weight field
    document.getElementById('editTotalWeight').value = totalWeight.toFixed(2);
    
    // Also calculate amount if rate is already entered
    calculateEditAmount();
}

// Calculate total amount in edit form
function calculateEditAmount() {
    const totalWeight = parseFloat(document.getElementById('editTotalWeight').value) || 0;
    const rate = parseFloat(document.getElementById('editRate').value) || 0;
    
    // Calculate total amount: Total Weight × Rate
    const totalAmount = totalWeight * rate;
    
    // Update total amount field
    document.getElementById('editTotalAmount').value = totalAmount.toFixed(2);
}

// Handle edit form submission
function handleEditSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(editForm);
    const purchaseId = formData.get('editId');
    
    const updatedPurchase = {
        id: purchaseId,
        date: formData.get('editDate'),
        seedType: formData.get('editSeedType'),
        farmerName: formData.get('editFarmerName'),
        farmerPhone: formData.get('editFarmerPhone'),
        village: formData.get('editVillage'),
        bags: parseInt(formData.get('editBags')),
        looseWeight: parseFloat(formData.get('editLooseWeight')),
        totalWeight: parseFloat(formData.get('editTotalWeight')),
        rate: parseFloat(formData.get('editRate')),
        totalAmount: parseFloat(formData.get('editTotalAmount')),
        notes: formData.get('editNotes'),
        createdAt: purchases.find(p => p.id === purchaseId).createdAt,
        updatedAt: new Date().toISOString()
    };
    
    // Validate data
    if (!validatePurchaseData(updatedPurchase)) {
        return;
    }
    
    // Update purchase
    const index = purchases.findIndex(p => p.id === purchaseId);
    if (index !== -1) {
        purchases[index] = updatedPurchase;
        savePurchases();
        updateStats();
        filterPurchases();
        renderTable();
        closeEditModal();
        showMessage('Purchase updated successfully!', 'success');
    }
}

// Handle delete confirmation
function handleDeleteConfirm() {
    const purchaseId = confirmDeleteBtn.dataset.purchaseId;
    
    // Remove purchase
    purchases = purchases.filter(p => p.id !== purchaseId);
    savePurchases();
    updateStats();
    filterPurchases();
    renderTable();
    closeDeleteModal();
    showMessage('Purchase deleted successfully!', 'success');
}

// Close edit modal
function closeEditModal() {
    editModal.style.display = 'none';
    editForm.reset();
}

// Close delete modal
function closeDeleteModal() {
    deleteModal.style.display = 'none';
}

// Update statistics
function updateStats() {
    const totalPurchases = purchases.length;
    const totalWeight = purchases.reduce((sum, p) => sum + p.totalWeight, 0);
    const totalValue = purchases.reduce((sum, p) => sum + p.totalAmount, 0);
    const uniqueFarmers = new Set(purchases.map(p => p.farmerPhone)).size;
    
    document.getElementById('totalPurchases').textContent = totalPurchases;
    document.getElementById('totalWeight').textContent = totalWeight.toFixed(2);
    document.getElementById('totalValue').textContent = `₹${totalValue.toFixed(2)}`;
    document.getElementById('totalFarmers').textContent = uniqueFarmers;
}

// Save purchases to localStorage
function savePurchases() {
    localStorage.setItem('seedPurchases', JSON.stringify(purchases));
}

// Load purchases from localStorage
function loadPurchases() {
    purchases = JSON.parse(localStorage.getItem('seedPurchases')) || [];
    filteredPurchases = [...purchases];
}

// Export to CSV
function exportToCSV() {
    const headers = ['Date', 'Farmer Name', 'Village', 'Seed Type', 'Phone', 'Bags (50kg)', 'Loose Weight (kg)', 'Total Weight (kg)', 'Rate (₹/kg)', 'Total (₹)', 'Notes'];
    const csvContent = [
        headers.join(','),
        ...filteredPurchases.map(purchase => [
            purchase.date,
            `"${purchase.farmerName}"`,
            `"${purchase.village}"`,
            purchase.seedType,
            purchase.farmerPhone || '',
            purchase.bags,
            purchase.looseWeight,
            purchase.totalWeight,
            purchase.rate,
            purchase.totalAmount,
            `"${purchase.notes || ''}"`
        ].join(','))
    ].join('\n');
    
    downloadFile(csvContent, 'seed-purchases.csv', 'text/csv');
    showMessage('CSV file downloaded successfully!', 'success');
}

// Export to PDF (simple text-based PDF)
function exportToPDF() {
    const content = generatePDFContent();
    const blob = new Blob([content], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'seed-purchases.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showMessage('PDF file downloaded successfully!', 'success');
}

// Generate PDF content
function generatePDFContent() {
    const title = 'Seed Purchase Report';
    const date = new Date().toLocaleDateString();
    const totalWeight = filteredPurchases.reduce((sum, p) => sum + p.totalWeight, 0);
    const totalValue = filteredPurchases.reduce((sum, p) => sum + p.totalAmount, 0);
    
    let content = `
%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj

2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj

3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
>>
endobj

4 0 obj
<<
/Length 500
>>
stream
BT
/F1 16 Tf
72 720 Td
(${title}) Tj
/F1 12 Tf
72 700 Td
(Generated on: ${date}) Tj
72 680 Td
(Total Purchases: ${filteredPurchases.length}) Tj
72 660 Td
(Total Weight: ${totalWeight.toFixed(2)} kg) Tj
72 640 Td
(Total Value: ₹${totalValue.toFixed(2)}) Tj
ET
endstream
endobj

xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000204 00000 n 
trailer
<<
/Size 5
/Root 1 0 R
>>
startxref
300
%%EOF
    `;
    
    return content;
}

// Download file helper
function downloadFile(content, filename, contentType) {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Show message
function showMessage(message, type) {
    // Remove existing messages
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    messageDiv.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        ${message}
    `;
    
    // Insert at the top of the main container
    const mainContainer = document.querySelector('.main-container');
    mainContainer.insertBefore(messageDiv, mainContainer.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 5000);
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN');
}

// Setup mobile navigation
function setupMobileNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}



// Add some sample data for demonstration
function addSampleData() {
    if (purchases.length === 0) {
        const sampleData = [
            {
                id: '1',
                date: '2024-01-15',
                seedType: 'Paddy',
                farmerName: 'Ram Kumar',
                farmerPhone: '9876543210',
                village: 'Village A',
                bags: 10,
                looseWeight: 5.5,
                totalWeight: 505.5,
                rate: 45.00,
                totalAmount: 22747.50,
                notes: 'Good quality paddy seeds - 10 bags + 5.5 kg loose',
                createdAt: '2024-01-15T10:00:00.000Z'
            },
            {
                id: '2',
                date: '2024-01-16',
                seedType: 'Maize',
                farmerName: 'Sita Devi',
                farmerPhone: '9876543211',
                village: 'Village B',
                bags: 6,
                looseWeight: 0.0,
                totalWeight: 300.0,
                rate: 52.00,
                totalAmount: 15600.00,
                notes: 'Premium maize seeds - 6 full bags',
                createdAt: '2024-01-16T11:30:00.000Z'
            },
            {
                id: '3',
                date: '2024-01-17',
                seedType: 'Peanut',
                farmerName: 'Lakshman Singh',
                farmerPhone: '9876543212',
                village: 'Village C',
                bags: 4,
                looseWeight: 0.0,
                totalWeight: 200.0,
                rate: 85.00,
                totalAmount: 17000.00,
                notes: 'Organic peanut seeds - 4 full bags',
                createdAt: '2024-01-17T09:15:00.000Z'
            }
        ];
        
        purchases.push(...sampleData);
        savePurchases();
        updateStats();
        filterPurchases();
        renderTable();
    }
}

// Uncomment the line below to add sample data for testing
// addSampleData();
