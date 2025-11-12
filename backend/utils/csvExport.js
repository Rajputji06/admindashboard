const createCsvWriter = require('csv-writer').createObjectCsvStringifier;

function exportCredentialsToCSV(credentials) {
  const csvStringifier = createCsvWriter({
    header: [
      { id: 'email', title: 'Email' },
      { id: 'url', title: 'URL' },
      { id: 'type', title: 'Type' },
      { id: 'source', title: 'Source' },
      { id: 'status', title: 'Status' },
      { id: 'severity', title: 'Severity' },
      { id: 'date', title: 'Date' }
    ]
  });

  const header = csvStringifier.getHeaderString();
  const records = csvStringifier.stringifyRecords(
    credentials.map(c => ({
      email: c.email,
      url: c.url || '',
      type: c.type,
      source: c.source || '',
      status: c.status,
      severity: c.severity,
      date: c.date ? new Date(c.date).toISOString() : ''
    }))
  );
  return header + records;
}

module.exports = { exportCredentialsToCSV };
