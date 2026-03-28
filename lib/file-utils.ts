export const uploadFile = async (file: File): Promise<string> => {
  // Simulate file upload to cloud storage
  return new Promise((resolve) => {
    setTimeout(() => {
      // Generate a mock URL for the uploaded file
      const fileUrl = `https://storage.studentms.com/uploads/${Date.now()}_${file.name}`
      resolve(fileUrl)
    }, 1000)
  })
}

export const uploadMultipleFiles = async (files: File[]): Promise<string[]> => {
  const uploadPromises = files.map((file) => uploadFile(file))
  return Promise.all(uploadPromises)
}

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes"
  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}

export const getFileType = (filename: string): string => {
  const extension = filename.split(".").pop()?.toLowerCase()

  const imageTypes = ["jpg", "jpeg", "png", "gif", "webp", "svg"]
  const documentTypes = ["pdf", "doc", "docx", "txt", "rtf"]
  const videoTypes = ["mp4", "avi", "mov", "wmv", "flv"]
  const audioTypes = ["mp3", "wav", "ogg", "aac"]

  if (imageTypes.includes(extension || "")) return "image"
  if (documentTypes.includes(extension || "")) return "document"
  if (videoTypes.includes(extension || "")) return "video"
  if (audioTypes.includes(extension || "")) return "audio"

  return "other"
}
