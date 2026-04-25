// import { useState } from "react";
// import axios from "axios";

// function SendEmail() {

//   const [excelFile, setExcelFile] = useState(null);
//   const [pdfFile, setPdfFile] = useState(null);
//   const [subject, setSubject] = useState("");
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(false);

//   const sendEmail = async () => {

//     if (!excelFile || !pdfFile) {
//       alert("Please upload Excel and PDF files");
//       return;
//     }

//     const formData = new FormData();

//     formData.append("file", excelFile);
//     formData.append("pdf", pdfFile);
//     formData.append("subject", subject);
//     formData.append("message", message);

//     try {

//       setLoading(true);

//       const res = await axios.post(
//         "http://127.0.0.1:8000/api/send-email/",
//         formData
//       );

//       alert("Emails Sent Successfully");

//       setLoading(false);

//     } catch (error) {

//       console.error(error);
//       alert("Email sending failed");

//       setLoading(false);
//     }
//   };

//   return (

//     <div style={styles.page}>

//       <div style={styles.card}>

//         <h2 style={styles.title}>Bulk Email Sender</h2>

//         <p style={styles.subtitle}>
//           Upload Excel file with emails and attach PDF
//         </p>

//         <div style={styles.field}>

//           <label>Upload Excel File</label>

//           <input
//             type="file"
//             accept=".xlsx"
//             onChange={(e) => setExcelFile(e.target.files[0])}
//           />

//         </div>

//         <div style={styles.field}>

//           <label>Upload PDF Attachment</label>

//           <input
//             type="file"
//             accept=".pdf"
//             onChange={(e) => setPdfFile(e.target.files[0])}
//           />

//         </div>

//         <div style={styles.field}>

//           <label>Email Subject</label>

//           <input
//             type="text"
//             placeholder="Enter subject"
//             value={subject}
//             onChange={(e) => setSubject(e.target.value)}
//             style={styles.input}
//           />

//         </div>

//         <div style={styles.field}>

//           <label>Email Message</label>

//           <textarea
//             placeholder="Enter message"
//             rows="5"
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             style={styles.textarea}
//           />

//         </div>

//         <button
//           style={styles.button}
//           onClick={sendEmail}
//         >

//           {loading ? "Sending..." : "Send Emails"}

//         </button>

//       </div>

//     </div>
//   );
// }

// export default SendEmail;



// const styles = {

//   page: {
//     height: "100vh",
//     background: "#f4f6fb",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center"
//   },

//   card: {
//     width: "420px",
//     background: "white",
//     padding: "30px",
//     borderRadius: "10px",
//     boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
//   },

//   title: {
//     textAlign: "center",
//     marginBottom: "10px"
//   },

//   subtitle: {
//     textAlign: "center",
//     color: "gray",
//     fontSize: "14px",
//     marginBottom: "25px"
//   },

//   field: {
//     marginBottom: "18px",
//     display: "flex",
//     flexDirection: "column"
//   },

//   input: {
//     padding: "10px",
//     borderRadius: "5px",
//     border: "1px solid #ccc",
//     marginTop: "5px"
//   },

//   textarea: {
//     padding: "10px",
//     borderRadius: "5px",
//     border: "1px solid #ccc",
//     marginTop: "5px"
//   },

//   button: {
//     width: "100%",
//     padding: "12px",
//     background: "#4f46e5",
//     color: "white",
//     border: "none",
//     borderRadius: "6px",
//     cursor: "pointer",
//     fontSize: "16px"
//   }

// };


// import { useState } from "react";
// import axios from "axios";

// function SendEmail() {

//   const [excelFile, setExcelFile] = useState(null);
//   const [pdfFile, setPdfFile] = useState(null);
//   const [subject, setSubject] = useState("");
//   const [message, setMessage] = useState("");
//   const [sentBy, setSentBy] = useState("");
//   const [loading, setLoading] = useState(false);

//   const sendEmail = async () => {

//     if (!excelFile || !pdfFile || !sentBy) {
//       alert("Please upload Excel, PDF and enter Sent By email");
//       return;
//     }

//     const formData = new FormData();

//     formData.append("file", excelFile);
//     formData.append("pdf", pdfFile);
//     formData.append("subject", subject);
//     formData.append("message", message);
//     formData.append("sent_by", sentBy);   // IMPORTANT

//     try {

//       setLoading(true);

//       await axios.post(
//         "http://127.0.0.1:8000/api/send-email/",
//         formData
//       );

//       alert("Emails Sent Successfully");

//       setLoading(false);

//     } catch (error) {

//       console.error(error);
//       alert("Email sending failed");

//       setLoading(false);
//     }
//   };

//   return (

//     <div style={styles.page}>

//       <div style={styles.card}>

//         <h2 style={styles.title}>Bulk Email Sender</h2>

//         <p style={styles.subtitle}>
//           Upload Excel file with emails and attach PDF
//         </p>

//         <div style={styles.field}>

//           <label>Sent By (Your Email)</label>

//           <input
//             type="email"
//             placeholder="Enter your email"
//             value={sentBy}
//             onChange={(e) => setSentBy(e.target.value)}
//             style={styles.input}
//           />

//         </div>

//         <div style={styles.field}>

//           <label>Upload Excel File</label>

//           <input
//             type="file"
//             accept=".xlsx"
//             onChange={(e) => setExcelFile(e.target.files[0])}
//           />

//         </div>

//         <div style={styles.field}>

//           <label>Upload PDF Attachment</label>

//           <input
//             type="file"
//             accept=".pdf"
//             onChange={(e) => setPdfFile(e.target.files[0])}
//           />

//         </div>

//         <div style={styles.field}>

//           <label>Email Subject</label>

//           <input
//             type="text"
//             placeholder="Enter subject"
//             value={subject}
//             onChange={(e) => setSubject(e.target.value)}
//             style={styles.input}
//           />

//         </div>

//         <div style={styles.field}>

//           <label>Email Message</label>

//           <textarea
//             placeholder="Enter message"
//             rows="5"
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             style={styles.textarea}
//           />

//         </div>

//         <button
//           style={styles.button}
//           onClick={sendEmail}
//         >

//           {loading ? "Sending..." : "Send Emails"}

//         </button>

//       </div>

//     </div>
//   );
// }

// export default SendEmail;


// const styles = {

//   page: {
//     height: "100vh",
//     background: "#f4f6fb",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center"
//   },

//   card: {
//     width: "420px",
//     background: "white",
//     padding: "30px",
//     borderRadius: "10px",
//     boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
//   },

//   title: {
//     textAlign: "center",
//     marginBottom: "10px"
//   },

//   subtitle: {
//     textAlign: "center",
//     color: "gray",
//     fontSize: "14px",
//     marginBottom: "25px"
//   },

//   field: {
//     marginBottom: "18px",
//     display: "flex",
//     flexDirection: "column"
//   },

//   input: {
//     padding: "10px",
//     borderRadius: "5px",
//     border: "1px solid #ccc",
//     marginTop: "5px"
//   },

//   textarea: {
//     padding: "10px",
//     borderRadius: "5px",
//     border: "1px solid #ccc",
//     marginTop: "5px"
//   },

//   button: {
//     width: "100%",
//     padding: "12px",
//     background: "#4f46e5",
//     color: "white",
//     border: "none",
//     borderRadius: "6px",
//     cursor: "pointer",
//     fontSize: "16px"
//   }

// };



import { useState } from "react";
import axios from "axios";

function SendEmail() {

  const [excelFile, setExcelFile] = useState(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sentBy, setSentBy] = useState("");
  const [loading, setLoading] = useState(false);

  const sendEmail = async () => {

    if (!excelFile || !sentBy) {
      alert("Please upload Excel and enter Sent By email");
      return;
    }

    const formData = new FormData();

    formData.append("file", excelFile);
    formData.append("subject", subject);
    formData.append("message", message);
    formData.append("sent_by", sentBy);

    try {

      setLoading(true);

      await axios.post(
        "https://hrms-deply-1.onrender.com/api/send-email/",
        formData
      );

      alert("Emails Sent Successfully");

      setLoading(false);

    } catch (error) {

      console.error(error);
      alert("Email sending failed");

      setLoading(false);
    }
  };

  return (

    <div style={styles.page}>

      <div style={styles.card}>

        <h2 style={styles.title}>Bulk Email Sender</h2>

        <p style={styles.subtitle}>
          Upload Excel file with emails
        </p>

        <div style={styles.field}>
          <label>Sent By (Your Email)</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={sentBy}
            onChange={(e) => setSentBy(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label>Upload Excel File</label>
          <input
            type="file"
            accept=".xlsx"
            onChange={(e) => setExcelFile(e.target.files[0])}
          />
        </div>

        <div style={styles.field}>
          <label>Email Subject</label>
          <input
            type="text"
            placeholder="Enter subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label>Email Message</label>
          <textarea
            placeholder="Enter message"
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={styles.textarea}
          />
        </div>

        <button
          style={styles.button}
          onClick={sendEmail}
        >
          {loading ? "Sending..." : "Send Emails"}
        </button>

      </div>
      

    </div>
  );
}

export default SendEmail;
const styles = {

  page: {
    height: "100vh",
    background: "#f4f6fb",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  card: {
    width: "420px",
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
  },

  title: {
    textAlign: "center",
    marginBottom: "10px"
  },

  subtitle: {
    textAlign: "center",
    color: "gray",
    fontSize: "14px",
    marginBottom: "25px"
  },

  field: {
    marginBottom: "18px",
    display: "flex",
    flexDirection: "column"
  },

  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginTop: "5px"
  },

  textarea: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginTop: "5px"
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px"
  }

};