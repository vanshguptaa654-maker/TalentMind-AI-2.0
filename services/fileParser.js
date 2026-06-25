const pdf = require("pdf-parse");
const mammoth = require("mammoth");
const Tesseract = require("tesseract.js");

/*
====================================
MAIN FILE PARSER
====================================
*/

async function parseFile(file) {
  try {
    if (!file) {
      throw new Error("No file provided");
    }

    const extension = file.originalname
      .split(".")
      .pop()
      .toLowerCase();

    let extractedText = "";

    switch (extension) {
      case "pdf":
        extractedText = await parsePDF(
          file.buffer
        );
        break;

      case "docx":
        extractedText = await parseDOCX(
          file.buffer
        );
        break;

      case "png":
      case "jpg":
      case "jpeg":
        extractedText = await parseImage(
          file.buffer
        );
        break;

      default:
        throw new Error(
          `Unsupported file format: ${extension}`
        );
    }

    return extractedText.trim();

  } catch (error) {

    console.error(
      "File Parser Error:",
      error.message
    );

    return "";
  }
}

/*
====================================
PDF PARSER
====================================
*/

async function parsePDF(buffer) {
  try {

    const data = await pdf(buffer);

    return data.text || "";

  } catch (error) {

    console.error(
      "PDF Parse Error:",
      error.message
    );

    return "";
  }
}

/*
====================================
DOCX PARSER
====================================
*/

async function parseDOCX(buffer) {
  try {

    const result =
      await mammoth.extractRawText({
        buffer
      });

    return result.value || "";

  } catch (error) {

    console.error(
      "DOCX Parse Error:",
      error.message
    );

    return "";
  }
}

/*
====================================
IMAGE OCR
====================================
*/

async function parseImage(buffer) {
  try {

    const result =
      await Tesseract.recognize(
        buffer,
        "eng",
        {
          logger: m => {
            if (
              m.status ===
              "recognizing text"
            ) {
              console.log(
                `OCR Progress: ${Math.round(
                  m.progress * 100
                )}%`
              );
            }
          }
        }
      );

    return result.data.text || "";

  } catch (error) {

    console.error(
      "OCR Error:",
      error.message
    );

    return "";
  }
}

/*
====================================
FILE TYPE VALIDATION
====================================
*/

function isSupportedFile(file) {
  const allowedExtensions = [
    "pdf",
    "docx",
    "png",
    "jpg",
    "jpeg"
  ];

  const extension = file.originalname
    .split(".")
    .pop()
    .toLowerCase();

  return allowedExtensions.includes(
    extension
  );
}

/*
====================================
GET FILE TYPE
====================================
*/

function getFileType(file) {
  return file.originalname
    .split(".")
    .pop()
    .toLowerCase();
}

/*
====================================
EXPORTS
====================================
*/

module.exports = {
  parseFile,
  isSupportedFile,
  getFileType
};