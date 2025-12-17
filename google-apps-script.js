// Google Apps Script Code
// Copy this code to your Google Apps Script project
// Instructions in SETUP.md

function doPost(e) {
  try {
    // Get the active spreadsheet (or specify by ID)
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Parse the incoming data
    var data = JSON.parse(e.postData.contents);

    // Check if headers exist, if not add them
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'Name',
        'Email',
        'Phone',
        'College',
        'Year',
        'Experience',
        'Motivation'
      ]);
    }

    // Append the new row
    sheet.appendRow([
      data.timestamp,
      data.name,
      data.email,
      data.phone,
      data.college,
      data.year,
      data.experience,
      data.motivation
    ]);

    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'success',
      'message': 'Data saved successfully'
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Return error response
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'error',
      'message': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: Handle GET requests for testing
function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    'status': 'success',
    'message': 'Google Apps Script is working!'
  })).setMimeType(ContentService.MimeType.JSON);
}
