  
        
        let registrations = [];
        
        document.getElementById('eventForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
        
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const contact = document.getElementById('contact').value.trim();
            const payment = document.getElementById('payment').value;
            const group = document.getElementById('group').value.trim();
            
            
            let isValid = true;
            
            if (name === '') {
                document.getElementById('nameError').style.display = 'block';
                isValid = false;
            } else {
                document.getElementById('nameError').style.display = 'none';
            }
            
            if (email === '' || !isValidEmail(email)) {
                document.getElementById('emailError').style.display = 'block';
                isValid = false;
            } else {
                document.getElementById('emailError').style.display = 'none';
            }
            
            if (contact === '' || !isValidPhone(contact)) {
                document.getElementById('contactError').style.display = 'block';
                isValid = false;
            } else {
                document.getElementById('contactError').style.display = 'none';
            }
            
            if (payment === '') {
                document.getElementById('paymentError').style.display = 'block';
                isValid = false;
            } else {
                document.getElementById('paymentError').style.display = 'none';
            }
            
        
            if (isValid) {
                
                const paymentId = 'PAY-' + Math.random().toString(36).substr(2, 9).toUpperCase();
                
                
                const registration = {
                    name,
                    email,
                    contact,
                    payment,
                    group: group || 'N/A',
                    paymentId,
                    timestamp: new Date()
                };
                
            
                registrations.push(registration);
                
            
                document.getElementById('confirmName').textContent = name;
                document.getElementById('confirmPaymentId').textContent = paymentId;
                document.getElementById('confirmGroup').textContent = group || 'N/A';
                
                
                document.getElementById('successMessage').style.display = 'block';
                
            
                updateRegistrationsTable();
                
                
                document.getElementById('eventForm').reset();
                
                
                setTimeout(() => {
                    document.getElementById('successMessage').style.display = 'none';
                }, 5000);
            }
        });
        
    
        function updateRegistrationsTable() {
            const tableBody = document.getElementById('registrationsBody');
            const noRegistrations = document.getElementById('noRegistrations');
            
            
            tableBody.innerHTML = '';
            
            if (registrations.length === 0) {
                noRegistrations.style.display = 'block';
                return;
            }
            
            noRegistrations.style.display = 'none';
            
            
            registrations.forEach((reg, index) => {
                const row = document.createElement('tr');
                
                row.innerHTML = `
                    <td>${reg.name}</td>
                    <td>${reg.email}</td>
                    <td>${reg.contact}</td>
                    <td>${formatPaymentMode(reg.payment)}</td>
                    <td>${reg.group}</td>
                    <td>${reg.paymentId}</td>
                    <td class="actions">
                        <button class="delete-btn" onclick="deleteRegistration(${index})">Delete</button>
                    </td>
                `;
                
                tableBody.appendChild(row);
            });
        }
        
        
        function deleteRegistration(index) {
            if (confirm('Are you sure you want to delete this registration?')) {
                registrations.splice(index, 1);
                updateRegistrationsTable();
            }
        }
        
        
        function formatPaymentMode(mode) {
            const modes = {
                'credit_card': 'Credit Card',
                'debit_card': 'Debit Card',
                'paypal': 'PayPal',
                'bank_transfer': 'Bank Transfer'
            };
            
            return modes[mode] || mode;
        }
        

        
        
        function isValidEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }
        
        function isValidPhone(phone) {
            const re = /^[\+]?[1-9][\d]{0,15}$/;
            return re.test(phone);
        }
        
    
 updateRegistrationsTable();
    