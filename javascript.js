<script>
// 1. Equipment Owner Registration Form
document.getElementById('ownerRegistrationForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // change to your MySQL user
  password: "Chimukusi72!", // change to your MySQL password
  database: "rentit_africa"
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL Connected...");
});

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// API ROUTES
app.get("/api/loads", (req, res) => {
  db.query("SELECT * FROM loads", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

app.post("/api/loads", (req, res) => {
  const { shipper_id, origin, destination, distance_km, load_type, description, weight_tons, truck_required, rate_usd, load_date } = req.body;
  const sql = `INSERT INTO loads (shipper_id, origin, destination, distance_km, load_type, description, weight_tons, truck_required, rate_usd, load_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  db.query(sql, [shipper_id, origin, destination, distance_km, load_type, description, weight_tons, truck_required, rate_usd, load_date], (err, result) => {
    if (err) throw err;
    res.json({ message: "Load added successfully", load_id: result.insertId });
  });
});

app.get("/api/equipment", (req, res) => {
  db.query("SELECT * FROM equipment", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

app.post("/api/equipment", (req, res) => {
  const { owner_id, category_id, name, description, capacity, location, image_url } = req.body;
  const sql = `INSERT INTO equipment (owner_id, category_id, name, description, capacity, location, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)`;
  db.query(sql, [owner_id, category_id, name, description, capacity, location, image_url], (err, result) => {
    if (err) throw err;
    res.json({ message: "Equipment listed successfully", equipment_id: result.insertId });
  });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
    // Collect form data
    const formData = {
        ownerFullName: document.getElementById('ownerFullName').value,
        ownerPassport: document.getElementById('ownerPassport').value,
        ownerCompanyName: document.getElementById('ownerCompanyName').value,
        ownerWhatsApp: document.getElementById('ownerWhatsApp').value,
        ownerOtherPhone: document.getElementById('ownerOtherPhone').value,
        ownerEmail: document.getElementById('ownerEmail').value,
        businessType: document.getElementById('businessType').value,
        ownerAddress: document.getElementById('ownerAddress').value,
        
        // Documents & Insurance
        licenceExpiry: document.getElementById('licenceExpiry').value,
        insuranceType: document.getElementById('insuranceType').value,
        insuranceExpiry: document.getElementById('insuranceExpiry').value,
        gitInsurance: document.getElementById('gitInsurance').value,
        
        // File uploads (simulated)
        equipmentPhotos: document.getElementById('equipmentPhotosInput').files.length,
        registrationDocs: document.getElementById('registrationDocsInput').files.length,
        insuranceDocs: document.getElementById('insuranceDocsInput').files.length,
        
        timestamp: new Date().toISOString()
    };
    
    // Collect equipment data - FIXED
    const equipmentEntries = document.querySelectorAll('.equipment-entry');
    const equipmentArray = [];
    
    equipmentEntries.forEach(entry => {
        // Get all input values from the equipment entry
        const equipmentType = entry.querySelector('select[name="equipmentType"]')?.value || 'Not specified';
        const equipmentDescription = entry.querySelector('input[name="equipmentDescription"]')?.value || 'Not specified';
        const equipmentModel = entry.querySelector('input[name="equipmentModel"]')?.value || 'Not specified';
        const regNumber = entry.querySelector('input[name="regNumber"]')?.value || 'Not specified';
        const serialNumber = entry.querySelector('input[name="serialNumber"]')?.value || 'Not specified';
        const fleetNumber = entry.querySelector('input[name="fleetNumber"]')?.value || 'Not specified';
        const manufactureYear = entry.querySelector('input[name="manufactureYear"]')?.value || 'Not specified';
        
        // Only add equipment if at least one field is filled
        if (equipmentType !== 'Not specified' || equipmentDescription !== 'Not specified') {
            equipmentArray.push({
                equipmentType,
                equipmentDescription,
                equipmentModel,
                regNumber,
                serialNumber,
                fleetNumber,
                manufactureYear
            });
        }
    });
    
    formData.equipment = equipmentArray;
    
    // Show loading state
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Processing...';
    submitBtn.disabled = true;
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Create comprehensive WhatsApp message
        let whatsappMessage = `*🏢 NEW EQUIPMENT OWNER REGISTRATION*%0A%0A`;
        
        // Owner Information
        whatsappMessage += `*👤 OWNER INFORMATION*%0A`;
        whatsappMessage += `• Full Name: ${formData.ownerFullName}%0A`;
        whatsappMessage += `• ID/Passport: ${formData.ownerPassport}%0A`;
        whatsappMessage += `• Company: ${formData.ownerCompanyName || 'Not provided'}%0A`;
        whatsappMessage += `• WhatsApp: ${formData.ownerWhatsApp}%0A`;
        whatsappMessage += `• Other Phone: ${formData.ownerOtherPhone || 'Not provided'}%0A`;
        whatsappMessage += `• Email: ${formData.ownerEmail || 'Not provided'}%0A`;
        whatsappMessage += `• Business Type: ${formData.businessType}%0A`;
        whatsappMessage += `• Address: ${formData.ownerAddress}%0A%0A`;
        
        // Equipment Details
        if (formData.equipment.length > 0) {
            whatsappMessage += `*🚚 EQUIPMENT DETAILS (${formData.equipment.length} item(s))*%0A`;
            formData.equipment.forEach((equip, index) => {
                whatsappMessage += `--- Equipment #${index + 1} ---%0A`;
                whatsappMessage += `• Equipment Type: ${equip.equipmentType}%0A`;
                whatsappMessage += `• Description: ${equip.equipmentDescription}%0A`;
                whatsappMessage += `• Make & Model: ${equip.equipmentModel}%0A`;
                whatsappMessage += `• Registration Number: ${equip.regNumber}%0A`;
                whatsappMessage += `• Serial/Chassis Number: ${equip.serialNumber}%0A`;
                whatsappMessage += `• Fleet Number: ${equip.fleetNumber}%0A`;
                whatsappMessage += `• Year of Manufacture: ${equip.manufactureYear}%0A%0A`;
            });
        } else {
            whatsappMessage += `*🚚 EQUIPMENT DETAILS*%0A`;
            whatsappMessage += `No equipment details provided%0A%0A`;
        }
        
        // Documents & Insurance
        whatsappMessage += `*📄 DOCUMENTS & INSURANCE*%0A`;
        whatsappMessage += `• Licence Disc Valid Until: ${formData.licenceExpiry || 'Not specified'}%0A`;
        whatsappMessage += `• Insurance Type: ${formData.insuranceType}%0A`;
        whatsappMessage += `• Insurance Expiry Date: ${formData.insuranceExpiry || 'Not specified'}%0A`;
        whatsappMessage += `• GIT (Goods In Transit) Insurance: ${formData.gitInsurance}%0A%0A`;
        
        // Equipment Photos & Documents
        whatsappMessage += `*📸 EQUIPMENT PHOTOS & DOCUMENTS*%0A`;
        whatsappMessage += `• Upload Equipment Photos: ${formData.equipmentPhotos} file(s) selected%0A`;
        whatsappMessage += `• Upload Registration Documents: ${formData.registrationDocs} file(s) selected%0A`;
        whatsappMessage += `• Upload Insurance Documents: ${formData.insuranceDocs} file(s) selected%0A%0A`;
        
        // Terms Agreement
        whatsappMessage += `*✓ TERMS & AGREEMENT*%0A`;
        whatsappMessage += `I confirm that all information provided is accurate and I agree to Rent It Africa's Terms of Service and Privacy Policy%0A%0A`;
        
        // Submission details
        whatsappMessage += `*📋 SUBMISSION DETAILS*%0A`;
        whatsappMessage += `• Submitted: ${new Date().toLocaleString()}%0A`;
        whatsappMessage += `• Form: Owner Registration%0A`;
        
        // Open WhatsApp with properly encoded message
        const encodedMessage = encodeURIComponent(whatsappMessage);
        window.open(`https://wa.me/27603633562?text=${encodedMessage}`, '_blank');
        
        // Show success message
        showNotification('✅ Owner registration submitted successfully! We will contact you within 24 hours.', 'success');
        
        // Reset form
        this.reset();
        
        // Reset equipment list to just one entry
        const equipmentList = document.getElementById('equipmentList');
        const firstEntry = equipmentList.querySelector('.equipment-entry');
        equipmentList.innerHTML = '';
        equipmentList.appendChild(firstEntry);
        
        // Reset equipment count
        equipmentCount = 1;
        
    } catch (error) {
        console.error('Form submission error:', error);
        showNotification('❌ Error submitting form. Please try again or contact us directly.', 'error');
    } finally {
        // Restore button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
});
    }
});

// 2. Technician Registration Form
document.getElementById('technicianRegistrationForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Collect selected skills
    const selectedSkills = Array.from(document.querySelectorAll('input[name="skills"]:checked'))
        .map(cb => cb.value);
    
    // Collect selected tools
    const selectedTools = Array.from(document.querySelectorAll('input[name="tools"]:checked'))
        .map(cb => cb.value);
    
    // Get selected equipment types
    const selectedEquipmentTypes = Array.from(document.getElementById('equipmentTypes').selectedOptions)
        .map(option => option.value);
    
    const formData = {
        techFullName: document.getElementById('techFullName').value,
        techPassport: document.getElementById('techPassport').value,
        techCompanyName: document.getElementById('techCompanyName').value,
        techContact: document.getElementById('techContact').value,
        techEmail: document.getElementById('techEmail').value,
        serviceType: document.getElementById('serviceType').value,
        techAddress: document.getElementById('techAddress').value,
        primarySpecialization: document.getElementById('primarySpecialization').value,
        skills: selectedSkills,
        equipmentTypes: selectedEquipmentTypes,
        specializedBrands: document.getElementById('specializedBrands').value,
        AreaOfSpecialization: document.getElementById('AreaOfSpecialization').value,
        yearsExperience: document.getElementById('yearsExperience').value,
        certifications: document.getElementById('certifications').value,
        previousExperience: document.getElementById('previousExperience').value,
        serviceRate: document.getElementById('serviceRate').value,
        rateAmount: document.getElementById('rateAmount').value,
        techAvailability: document.getElementById('techAvailability').value,
        responseTime: document.getElementById('responseTime').value,
        serviceDescription: document.getElementById('serviceDescription').value,
        serviceVehicle: document.getElementById('serviceVehicle').value,
        tools: selectedTools,
        
        // File uploads
        certificationDocs: document.getElementById('certificationDocsInput').files.length,
        portfolioPhotos: document.getElementById('portfolioPhotosInput').files.length,
        
        timestamp: new Date().toISOString()
    };
    
    // Show loading state
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Processing...';
    submitBtn.disabled = true;
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Create comprehensive WhatsApp message
        let whatsappMessage = `*🔧 NEW TECHNICIAN REGISTRATION*%0A%0A`;
        
        // Technician Information
        whatsappMessage += `*👤 TECHNICIAN INFORMATION*%0A`;
        whatsappMessage += `• Full Name: ${formData.techFullName}%0A`;
        whatsappMessage += `• ID/Passport: ${formData.techPassport}%0A`;
        whatsappMessage += `• Company: ${formData.techCompanyName || 'Not provided'}%0A`;
        whatsappMessage += `• Contact: ${formData.techContact}%0A`;
        whatsappMessage += `• Email: ${formData.techEmail || 'Not provided'}%0A`;
        whatsappMessage += `• Service Type: ${formData.serviceType}%0A`;
        whatsappMessage += `• Address/Service Area: ${formData.techAddress}%0A%0A`;
        
        // Specializations & Skills
        whatsappMessage += `*🛠️ SPECIALIZATIONS & SKILLS*%0A`;
        whatsappMessage += `• Primary Specialization: ${formData.primarySpecialization}%0A`;
        whatsappMessage += `• Skills: ${formData.skills.length > 0 ? formData.skills.join(', ') : 'None selected'}%0A`;
        whatsappMessage += `• Equipment Types: ${formData.equipmentTypes.length > 0 ? formData.equipmentTypes.join(', ') : 'None selected'}%0A`;
        whatsappMessage += `• Specialized Brands: ${formData.specializedBrands || 'Not specified'}%0A`;
        if (formData.AreaOfSpecialization) {
            whatsappMessage += `• Other Services: ${formData.AreaOfSpecialization}%0A`;
        }
        
        // Experience & Qualifications
        whatsappMessage += `%0A*📚 EXPERIENCE & QUALIFICATIONS*%0A`;
        whatsappMessage += `• Years of Experience: ${formData.yearsExperience}%0A`;
        whatsappMessage += `• Certifications: ${formData.certifications || 'Not specified'}%0A`;
        if (formData.previousExperience) {
            whatsappMessage += `• Previous Experience: ${formData.previousExperience}%0A`;
        }
        
        // Service Details
        whatsappMessage += `%0A*💼 SERVICE DETAILS*%0A`;
        whatsappMessage += `• Service Rate: ${formData.serviceRate}${formData.rateAmount ? ' ($' + formData.rateAmount + ')' : ''}%0A`;
        whatsappMessage += `• Availability: ${formData.techAvailability}%0A`;
        whatsappMessage += `• Response Time: ${formData.responseTime}%0A`;
        if (formData.serviceDescription) {
            whatsappMessage += `• Service Description: ${formData.serviceDescription}%0A`;
        }
        whatsappMessage += `• Service Vehicle: ${formData.serviceVehicle}%0A`;
        whatsappMessage += `• Tools/Equipment: ${formData.tools.length > 0 ? formData.tools.join(', ') : 'None selected'}%0A`;
        
        // Documents
        whatsappMessage += `%0A*📄 DOCUMENTS & PORTFOLIO*%0A`;
        whatsappMessage += `• Certification Docs: ${formData.certificationDocs} file(s)%0A`;
        whatsappMessage += `• Portfolio Photos: ${formData.portfolioPhotos} file(s)%0A%0A`;
        
        // Submission details
        whatsappMessage += `*📋 SUBMISSION DETAILS*%0A`;
        whatsappMessage += `• Submitted: ${new Date().toLocaleString()}%0A`;
        whatsappMessage += `• Form: Technician Registration%0A`;
        
        // Open WhatsApp
        window.open(`https://wa.me/27603633562?text=${whatsappMessage}`, '_blank');
        
        // Show success message
        showNotification('✅ Technician registration submitted successfully! We will review your application within 48 hours.', 'success');
        
        // Reset form
        this.reset();
        
    } catch (error) {
        showNotification('❌ Error submitting form. Please try again or contact us directly.', 'error');
    } finally {
        // Restore button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
});

// 3. List Equipment Form
document.getElementById('equipmentForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Collect selected delivery options
    const deliveryOptions = Array.from(document.querySelectorAll('input[name="listDelivery"]:checked'))
        .map(cb => cb.value);
    
    const formData = {
        listOwnerName: document.getElementById('listOwnerName').value,
        listCompanyName: document.getElementById('listCompanyName').value,
        listOwnerPhone: document.getElementById('listOwnerPhone').value,
        listOwnerPassport: document.getElementById('listOwnerPassport').value,
        listEquipmentCategory: document.getElementById('listEquipmentCategory').value,
        listEquipmentTitle: document.getElementById('listEquipmentTitle').value,
        listLocation: document.getElementById('listLocation').value,
        listDailyRate: document.getElementById('listDailyRate').value,
        listMinRental: document.getElementById('listMinRental').value,
        listOperator: document.getElementById('listOperator').value,
        listDeposit: document.getElementById('listDeposit').value,
        listInsurance: document.getElementById('listInsurance').value,
        listDelivery: deliveryOptions,
        listEquipmentDescription: document.getElementById('listEquipmentDescription').value,
        equipmentPhotos: document.getElementById('listEquipmentPhotos').files.length,
        
        timestamp: new Date().toISOString()
    };
    
    // Show loading state
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Processing...';
    submitBtn.disabled = true;
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Create comprehensive WhatsApp message
        let whatsappMessage = `*🚀 NEW EQUIPMENT LISTING*%0A%0A`;
        
        // Owner Information
        whatsappMessage += `*👤 LISTING OWNER*%0A`;
        whatsappMessage += `• Name: ${formData.listOwnerName}%0A`;
        whatsappMessage += `• ID/Passport: ${formData.listOwnerPassport}%0A`;
        whatsappMessage += `• Company: ${formData.listCompanyName || 'Not provided'}%0A`;
        whatsappMessage += `• Contact: ${formData.listOwnerPhone}%0A%0A`;
        
        // Equipment Details
        whatsappMessage += `*🚚 EQUIPMENT DETAILS*%0A`;
        whatsappMessage += `• Equipment Title: ${formData.listEquipmentTitle}%0A`;
        whatsappMessage += `• Category: ${formData.listEquipmentCategory}%0A`;
        whatsappMessage += `• Location: ${formData.listLocation}%0A`;
        whatsappMessage += `• Daily Rate: $${formData.listDailyRate || 'Not specified'}%0A`;
        whatsappMessage += `• Min Rental Period: ${formData.listMinRental}%0A`;
        whatsappMessage += `• Operator: ${formData.listOperator}%0A`;
        whatsappMessage += `• Security Deposit: ${formData.listDeposit ? '$' + formData.listDeposit : 'Not specified'}%0A`;
        whatsappMessage += `• Insurance: ${formData.listInsurance}%0A`;
        whatsappMessage += `• Delivery Options: ${formData.listDelivery.join(', ')}%0A`;
        
        // Equipment Description
        if (formData.listEquipmentDescription) {
            whatsappMessage += `%0A*📝 DESCRIPTION*%0A`;
            whatsappMessage += `${formData.listEquipmentDescription}%0A`;
        }
        
        // Photos
        whatsappMessage += `%0A*📸 PHOTOS*%0A`;
        whatsappMessage += `• Photos Uploaded: ${formData.equipmentPhotos} file(s)%0A%0A`;
        
        // Submission details
        whatsappMessage += `*📋 SUBMISSION DETAILS*%0A`;
        whatsappMessage += `• Submitted: ${new Date().toLocaleString()}%0A`;
        whatsappMessage += `• Form: Equipment Listing%0A`;
        
        // Open WhatsApp
        window.open(`https://wa.me/27603633562?text=${whatsappMessage}`, '_blank');
        
        // Show success message
        showNotification('✅ Equipment listing submitted successfully! It will appear on the site after verification.', 'success');
        
        // Reset form
        this.reset();
        
    } catch (error) {
        showNotification('❌ Error submitting form. Please try again or contact us directly.', 'error');
    } finally {
        // Restore button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
});

// 4. Load Posting Form (Return Loads)
document.getElementById('returnForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = {
        loadName: document.getElementById('loadName').value,
        loadCompanyName: document.getElementById('loadCompanyName').value,
        loadPhone: document.getElementById('loadPhone').value,
        loadRole: document.getElementById('loadRole').value,
        loadOrigin: document.getElementById('loadOrigin').value,
        loadDestination: document.getElementById('loadDestination').value,
        loadDate: document.getElementById('loadDate').value,
        loadDetails: document.getElementById('loadDetails').value,
        
        timestamp: new Date().toISOString()
    };
    
    // Show loading state
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Sending...';
    submitBtn.disabled = true;
    
    try {
        // Simulate delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Create comprehensive WhatsApp message
        let whatsappMessage = `*📦 NEW LOAD POSTING*%0A%0A`;
        
        // Posting Information
        whatsappMessage += `*👤 POSTER INFORMATION*%0A`;
        whatsappMessage += `• Name: ${formData.loadName}%0A`;
        whatsappMessage += `• Role: ${formData.loadRole}%0A`;
        whatsappMessage += `• Company: ${formData.loadCompanyName || 'Not provided'}%0A`;
        whatsappMessage += `• Contact: ${formData.loadPhone}%0A%0A`;
        
        // Load Details
        whatsappMessage += `*📍 LOAD DETAILS*%0A`;
        whatsappMessage += `• Origin: ${formData.loadOrigin}%0A`;
        whatsappMessage += `• Destination: ${formData.loadDestination}%0A`;
        whatsappMessage += `• Date: ${formData.loadDate}%0A%0A`;
        
        // Load Description
        if (formData.loadDetails) {
            whatsappMessage += `*📝 LOAD DESCRIPTION*%0A`;
            whatsappMessage += `${formData.loadDetails}%0A%0A`;
        }
        
        // Submission details
        whatsappMessage += `*📋 SUBMISSION DETAILS*%0A`;
        whatsappMessage += `• Submitted: ${new Date().toLocaleString()}%0A`;
        whatsappMessage += `• Form: Load Posting%0A`;
        
        // Open WhatsApp
        window.open(`https://wa.me/27603633562?text=${whatsappMessage}`, '_blank');
        
        // Show success message
        showNotification('✅ Load posted successfully! The details have been sent via WhatsApp.', 'success');
        
        // Reset form
        this.reset();
        
    } catch (error) {
        showNotification('❌ Error posting load. Please try again or contact us directly.', 'error');
    } finally {
        // Restore button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
});

// 5. Contact Form
document.getElementById('contactForm')?.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = {
        contactName: document.getElementById('contactName').value,
        contactPhone: document.getElementById('contactPhone').value,
        contactEmail: document.getElementById('contactEmail').value,
        contactSubject: document.getElementById('contactSubject').value,
        contactMessage: document.getElementById('contactMessage').value,
        
        timestamp: new Date().toISOString()
    };
    
    // Show loading state
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Sending...';
    submitBtn.disabled = true;
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Create comprehensive WhatsApp message
        let whatsappMessage = `*📞 NEW CONTACT MESSAGE*%0A%0A`;
        
        // Contact Information
        whatsappMessage += `*👤 CONTACT INFORMATION*%0A`;
        whatsappMessage += `• Name: ${formData.contactName}%0A`;
        whatsappMessage += `• Phone: ${formData.contactPhone}%0A`;
        whatsappMessage += `• Email: ${formData.contactEmail || 'Not provided'}%0A`;
        whatsappMessage += `• Subject: ${formData.contactSubject}%0A%0A`;
        
        // Message
        whatsappMessage += `*💬 MESSAGE*%0A`;
        whatsappMessage += `${formData.contactMessage}%0A%0A`;
        
        // Submission details
        whatsappMessage += `*📋 SUBMISSION DETAILS*%0A`;
        whatsappMessage += `• Submitted: ${new Date().toLocaleString()}%0A`;
        whatsappMessage += `• Form: Contact Form%0A`;
        
        // Open WhatsApp
        window.open(`https://wa.me/27603633562?text=${whatsappMessage}`, '_blank');
        
        // Show success message
        showNotification('✅ Message sent successfully! We will respond within 24 hours.', 'success');
        
        // Reset form
        this.reset();
        
    } catch (error) {
        showNotification('❌ Error sending message. Please try again or contact us directly.', 'error');
    } finally {
        // Restore button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
});

// Notification function
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.custom-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `custom-notification fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg transform transition-all duration-300 ${
        type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
    }`;
    notification.innerHTML = `
        <div class="flex items-center">
            ${type === 'success' ? '<i class="fas fa-check-circle mr-3"></i>' : '<i class="fas fa-exclamation-circle mr-3"></i>'}
            <span>${message}</span>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 10);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Add equipment button functionality
let equipmentCount = 1;
document.getElementById('addEquipment')?.addEventListener('click', function() {
    equipmentCount++;
    const equipmentList = document.getElementById('equipmentList');
    const newEntry = document.createElement('div');
    newEntry.className = 'equipment-entry border-b pb-6 mb-6';
    newEntry.innerHTML = `
        <h4 class="font-semibold text-lg mb-4">Equipment #${equipmentCount}</h4>
        <div class="grid md:grid-cols-2 gap-6">
            <div>
                <label class="block mb-2 font-medium text-gray-700">Equipment Type *</label>
                <select name="equipmentType" required class="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500">
                    <option value="">Select type</option>
                    <option value="Truck">Truck</option>
                    <option value="Trailer">Trailer</option>
                    <option value="Yellow Machine / Construction">Yellow Machine / Construction</option>
                    <option value="Agric Machine">Agric Machine</option>
                    <option value="Recreational">Recreational / Caravan / Luggage Trailer / Boat</option>
                    <option value="Other">Other</option>
                </select>
            </div>
            <div>
                <label class="block mb-2 font-medium text-gray-700">Description *</label>
                <input type="text" name="equipmentDescription" required class="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500" placeholder="e.g., Rigid (5t), Tractor (450hp), TLB, Generator (10KVa), Plough (4 disc)">
            </div>
            <div>
                <label class="block mb-2 font-medium text-gray-700">Make & Model *</label>
                <input type="text" name="equipmentModel" required class="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500" placeholder="e.g., M-Benz Actros 3344, Claas,">
            </div>
            <div>
                <label class="block mb-2 font-medium text-gray-700">Registration Number *</label>
                <input type="text" name="regNumber" required class="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500" placeholder="e.g., ABC1234">
            </div>
            <div>
                <label class="block mb-2 font-medium text-gray-700">Serial/Chassis Number</label>
                <input type="text" name="serialNumber" class="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500">
            </div>
            <div>
                <label class="block mb-2 font-medium text-gray-700">Fleet Number (if applicable)</label>
                <input type="text" name="fleetNumber" class="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500" placeholder="eg Truck No H0010, Trailer No T023">
            </div>
            <div>
                <label class="block mb-2 font-medium text-gray-700">Year of Manufacture</label>
                <input type="number" name="manufactureYear" class="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500" min="1990" max="2025">
            </div>
        </div>
        <button type="button" class="mt-4 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition remove-equipment">
            Remove This Equipment
        </button>
    `;
    equipmentList.appendChild(newEntry);
    
    // Add remove functionality
    newEntry.querySelector('.remove-equipment').addEventListener('click', function() {
        equipmentList.removeChild(newEntry);
        equipmentCount--;
        // Renumber remaining equipment
        const entries = equipmentList.querySelectorAll('.equipment-entry');
        entries.forEach((entry, index) => {
            entry.querySelector('h4').textContent = `Equipment #${index + 1}`;
        });
    });
});

// File upload button handlers
document.getElementById('selectEquipmentPhotos')?.addEventListener('click', function() {
    document.getElementById('equipmentPhotosInput').click();
});

document.getElementById('selectRegistrationDocs')?.addEventListener('click', function() {
    document.getElementById('registrationDocsInput').click();
});

document.getElementById('selectInsuranceDocs')?.addEventListener('click', function() {
    document.getElementById('insuranceDocsInput').click();
});

document.getElementById('selectCertificationDocs')?.addEventListener('click', function() {
    document.getElementById('certificationDocsInput').click();
});

document.getElementById('selectPortfolioPhotos')?.addEventListener('click', function() {
    document.getElementById('portfolioPhotosInput').click();
});

document.getElementById('selectListEquipmentPhotos')?.addEventListener('click', function() {
    document.getElementById('listEquipmentPhotos').click();
});

// Display file names when selected
document.querySelectorAll('input[type="file"]').forEach(input => {
    input.addEventListener('change', function() {
        const button = this.previousElementSibling?.querySelector('button');
        if (button && this.files.length > 0) {
            if (this.files.length === 1) {
                button.textContent = `1 file selected`;
            } else {
                button.textContent = `${this.files.length} files selected`;
            }
        }
    });
});

// Set minimum date for load date to today
const loadDateInput = document.getElementById('loadDate');
if (loadDateInput) {
    const today = new Date().toISOString().split('T')[0];
    loadDateInput.min = today;
    loadDateInput.value = today;
}

// Add style for notification
const style = document.createElement('style');
style.textContent = `
    .custom-notification {
        opacity: 0;
        transform: translateY(-20px);
        max-width: 400px;
        z-index: 9999;
    }
`;
document.head.appendChild(style);

// Initialize forms with default values
document.addEventListener('DOMContentLoaded', function() {
    // Set insurance expiry to 1 year from now
    const insuranceExpiry = document.getElementById('insuranceExpiry');
    if (insuranceExpiry) {
        const nextYear = new Date();
        nextYear.setFullYear(nextYear.getFullYear() + 1);
        insuranceExpiry.value = nextYear.toISOString().split('T')[0];
    }
    
    // Set licence expiry to 1 year from now
    const licenceExpiry = document.getElementById('licenceExpiry');
    if (licenceExpiry) {
        const nextYear = new Date();
        nextYear.setFullYear(nextYear.getFullYear() + 1);
        licenceExpiry.value = nextYear.toISOString().split('T')[0];
    }
});
</script>