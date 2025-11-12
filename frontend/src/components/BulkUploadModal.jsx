// src/components/BulkUploadModal.jsx (SIMPLIFIED - Just Upload and Display As-Is)
import React, { useState } from 'react';
import { XMarkIcon, CloudArrowUpIcon, DocumentTextIcon } from '@heroicons/react/24/outline';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';

const BulkUploadModal = ({ isOpen, onClose, onUpload }) => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [dataType, setDataType] = useState('credentials');
    const [preview, setPreview] = useState(null);
    const [error, setError] = useState(null);
    const [parsedData, setParsedData] = useState([]);
    const [headers, setHeaders] = useState([]);

    if (!isOpen) return null;

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        setError(null);
        setPreview(null);
        setParsedData([]);
        setHeaders([]);
        
        if (!file) {
            setSelectedFile(null);
            return;
        }

        const fileExtension = file.name.split('.').pop().toLowerCase();
        
        if (!['csv', 'xlsx', 'xls'].includes(fileExtension)) {
            setError('Please upload a CSV or XLSX file');
            setSelectedFile(null);
            return;
        }

        setSelectedFile(file);

        try {
            if (fileExtension === 'csv') {
                parseCSV(file);
            } else {
                parseXLSX(file);
            }
        } catch (err) {
            setError('Failed to parse file: ' + err.message);
        }
    };

    const parseCSV = (file) => {
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            dynamicTyping: false,
            complete: (results) => {
                if (results.data.length > 0) {
                    const fileHeaders = Object.keys(results.data[0]);
                    setHeaders(fileHeaders);
                    setParsedData(results.data);
                    setPreview(results.data.slice(0, 5)); // Show first 5 rows
                } else {
                    setError('File is empty');
                }
            },
            error: (error) => {
                setError('Failed to parse CSV: ' + error.message);
            }
        });
    };

    const parseXLSX = (file) => {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                
                const firstSheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[firstSheetName];
                
                const jsonData = XLSX.utils.sheet_to_json(worksheet, { 
                    raw: false,
                    defval: ''
                });
                
                if (jsonData.length > 0) {
                    const fileHeaders = Object.keys(jsonData[0]);
                    setHeaders(fileHeaders);
                    setParsedData(jsonData);
                    setPreview(jsonData.slice(0, 5)); // Show first 5 rows
                } else {
                    setError('File is empty');
                }
            } catch (err) {
                setError('Failed to parse XLSX: ' + err.message);
            }
        };
        
        reader.onerror = () => {
            setError('Failed to read file');
        };
        
        reader.readAsArrayBuffer(file);
    };

    const handleUpload = () => {
        if (!selectedFile) {
            setError('Please select a file');
            return;
        }

        if (parsedData.length === 0) {
            setError('No data found in file');
            return;
        }

        // Just send the data exactly as it is from the file
        console.log(`📤 Uploading ${parsedData.length} rows of ${dataType} data as-is`);
        onUpload(parsedData, dataType);
        handleClose();
    };

    const handleClose = () => {
        setSelectedFile(null);
        setPreview(null);
        setError(null);
        setParsedData([]);
        setHeaders([]);
        setDataType('credentials');
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 overflow-y-auto h-full w-full z-50 flex justify-center items-center">
            <div className="relative bg-white rounded-lg shadow-xl p-6 w-full max-w-5xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center pb-3 border-b border-gray-200 sticky top-0 bg-white z-10">
                    <h3 className="text-xl font-semibold text-gray-900">Bulk Upload Data</h3>
                    <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <XMarkIcon className="h-6 w-6" />
                    </button>
                </div>

                <div className="mt-4 space-y-4">
                    {/* Data Type Selection */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Select Data Type
                        </label>
                        <div className="flex space-x-4">
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    value="credentials"
                                    checked={dataType === 'credentials'}
                                    onChange={(e) => setDataType(e.target.value)}
                                    className="h-4 w-4 text-blue-600 border-gray-300"
                                />
                                <span className="ml-2 text-sm text-gray-700">Credentials</span>
                            </label>
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    value="vulnerabilities"
                                    checked={dataType === 'vulnerabilities'}
                                    onChange={(e) => setDataType(e.target.value)}
                                    className="h-4 w-4 text-blue-600 border-gray-300"
                                />
                                <span className="ml-2 text-sm text-gray-700">Vulnerabilities</span>
                            </label>
                        </div>
                    </div>

                    {/* File Upload */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Upload File (CSV or XLSX)
                        </label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-blue-400 transition-colors">
                            <div className="space-y-1 text-center">
                                <CloudArrowUpIcon className="mx-auto h-12 w-12 text-gray-400" />
                                <div className="flex text-sm text-gray-600">
                                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500">
                                        <span>Upload a file</span>
                                        <input
                                            type="file"
                                            accept=".csv,.xlsx,.xls"
                                            onChange={handleFileChange}
                                            className="sr-only"
                                        />
                                    </label>
                                    <p className="pl-1">or drag and drop</p>
                                </div>
                                <p className="text-xs text-gray-500">CSV, XLSX, or XLS files</p>
                            </div>
                        </div>
                    </div>

                    {/* Selected File Info */}
                    {selectedFile && (
                        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-md">
                            <div className="flex items-center">
                                <DocumentTextIcon className="h-5 w-5 text-blue-600 mr-2" />
                                <span className="text-sm text-gray-700 font-medium">{selectedFile.name}</span>
                            </div>
                            <div className="text-right">
                                <span className="text-sm text-gray-600">
                                    {parsedData.length} rows • {headers.length} columns
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                            <p className="text-sm text-red-600">{error}</p>
                        </div>
                    )}

                    {/* Preview - Shows EXACT data from file */}
                    {preview && preview.length > 0 && (
                        <div className="mt-4">
                            <h4 className="text-sm font-semibold text-gray-700 mb-2">
                                Preview (First {preview.length} rows - Data will be uploaded as shown)
                            </h4>
                            <div className="overflow-x-auto border border-gray-200 rounded-md" style={{ maxHeight: '400px' }}>
                                <table className="min-w-full text-xs">
                                    <thead className="bg-gray-50 sticky top-0">
                                        <tr>
                                            <th className="px-3 py-2 text-left font-semibold text-gray-700 border-r border-gray-200 bg-gray-100">
                                                #
                                            </th>
                                            {headers.map((header, idx) => (
                                                <th key={idx} className="px-4 py-2 text-left font-semibold text-gray-700 border-r border-gray-200 whitespace-nowrap">
                                                    {header}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {preview.map((row, rowIdx) => (
                                            <tr key={rowIdx} className="hover:bg-gray-50">
                                                <td className="px-3 py-2 text-gray-500 font-medium border-r border-gray-200 bg-gray-50">
                                                    {rowIdx + 1}
                                                </td>
                                                {headers.map((header, colIdx) => (
                                                    <td key={colIdx} className="px-4 py-2 text-gray-700 border-r border-gray-200">
                                                        {row[header] || '-'}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <p className="text-xs text-gray-500 mt-2">
                                Showing {preview.length} of {parsedData.length} total rows
                            </p>
                        </div>
                    )}

                    {/* Info Message */}
                    <div className="mt-4 p-4 bg-green-50 rounded-md border border-green-200">
                        <p className="text-sm text-green-800">
                            <strong>✓ Simple Upload:</strong> Your file will be uploaded exactly as shown above. 
                            All columns and data will be preserved in the system.
                        </p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex justify-end space-x-3 pt-4 border-t border-gray-200">
                    <button
                        type="button"
                        onClick={handleClose}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={handleUpload}
                        disabled={!selectedFile || parsedData.length === 0}
                        className={`px-4 py-2 text-sm font-medium text-white rounded-md shadow-sm transition-colors ${
                            selectedFile && parsedData.length > 0
                                ? 'bg-blue-600 hover:bg-blue-700'
                                : 'bg-gray-400 cursor-not-allowed'
                        }`}
                    >
                        {parsedData.length > 0 ? `Upload ${parsedData.length} Rows` : 'Upload'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BulkUploadModal;