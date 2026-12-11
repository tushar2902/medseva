const MAX_SIZE = 2 * 1024 * 1024; // 2 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];

export const uploadService = {
  validate(file) {
    if (!file) return 'No file selected.';
    if (!ALLOWED_TYPES.includes(file.type)) return 'Only JPG, JPEG, PNG and PDF files are allowed.';
    if (file.size > MAX_SIZE) return 'File size must be 2 MB or less.';
    return null;
  },

  // Simulated upload - frontend only, no actual network request.
  async upload(file) {
    const error = this.validate(file);
    if (error) throw new Error(error);
    await new Promise((resolve) => setTimeout(resolve, 900));
    return { name: file.name, size: file.size, type: file.type, uploadedAt: new Date().toISOString() };
  },
};
