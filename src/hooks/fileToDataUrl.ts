// Turn the selected file into text, so it can be sent to the server
const fileToDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Could not read the receipt file'));
    reader.readAsDataURL(file);
  });

export default fileToDataUrl;
