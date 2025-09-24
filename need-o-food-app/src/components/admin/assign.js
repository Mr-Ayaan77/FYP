fetch('/path/to/your/php/assign_donation.php', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({
    donation_id: 123,
    id_column: 'donation_id',
    volunteer_name: 'John Doe',
    volunteer_phone: '123456789',
    assignment_status: 'Assigned',
    notes: 'Urgent'
  })
})
.then(res => res.json())
.then(data => {
  if(data.success){
    alert(data.message);
    // refresh UI or state here
  } else {
    alert('Error: ' + data.error);
  }
});
