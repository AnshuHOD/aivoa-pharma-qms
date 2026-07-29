import pypdf
import docx
import email
from email import policy
import io

def parse_pdf(file_bytes: bytes) -> str:
    try:
        reader = pypdf.PdfReader(io.BytesIO(file_bytes))
        text_content = []
        for page in reader.pages:
            t = page.extract_text()
            if t:
                text_content.append(t)
        return "\n".join(text_content)
    except Exception as e:
        return f"Error parsing PDF: {str(e)}"

def parse_docx(file_bytes: bytes) -> str:
    try:
        doc = docx.Document(io.BytesIO(file_bytes))
        return "\n".join([p.text for p in doc.paragraphs if p.text])
    except Exception as e:
        return f"Error parsing DOCX: {str(e)}"

def parse_eml(file_bytes: bytes) -> str:
    try:
        msg = email.message_from_bytes(file_bytes, policy=policy.default)
        body = ""
        if msg.is_multipart():
            for part in msg.walk():
                content_type = part.get_content_type()
                if content_type == "text/plain":
                    body += part.get_payload(decode=True).decode(part.get_content_charset() or 'utf-8', errors='ignore')
        else:
            body = msg.get_payload(decode=True).decode(msg.get_content_charset() or 'utf-8', errors='ignore')
        
        subject = msg.get('subject', '')
        from_sender = msg.get('from', '')
        date = msg.get('date', '')
        return f"Subject: {subject}\nFrom: {from_sender}\nDate: {date}\n\n{body}"
    except Exception as e:
        return f"Error parsing EML: {str(e)}"

def extract_text_from_file(filename: str, file_bytes: bytes) -> str:
    ext = filename.split(".")[-1].lower() if "." in filename else ""
    if ext == "pdf":
        return parse_pdf(file_bytes)
    elif ext in ["docx", "doc"]:
        return parse_docx(file_bytes)
    elif ext == "eml":
        return parse_eml(file_bytes)
    else:
        # Default text decode
        try:
            return file_bytes.decode("utf-8", errors="ignore")
        except Exception as e:
            return f"Error reading text: {str(e)}"
