const API_BASE_URL = 'http://localhost:8080/api/download';

export const downloadFile = async (url) => {
    // We don't need a complex fetch here because we want to trigger a browser download.
    // For single files, we can just navigate or use an anchor tag.
    // But to handle errors or headers better, we might want to fetch a blob.

    // However, for the "Bulk" feature which is sequential, we need a way to trigger it programmatically.
    // The simplest way to trigger a download is creating an invisible anchor tag.

    // We will point to our backend proxy.
    const downloadUrl = `${API_BASE_URL}?url=${encodeURIComponent(url)}`;

    // Method 1: Window location (might replace page) - Bad for bulk
    // Method 2: Hidden iframe - Old school
    // Method 3: Anchor tag click - Standard for modern apps

    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = ''; // Let backend Content-Disposition handle filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Add a small delay to allow the browser to register the download before the loop continues
    return new Promise(resolve => setTimeout(resolve, 1000));
};
