// Step 1: Get documents from localStorage or create empty array
let documents = JSON.parse(localStorage.getItem("documents")) || [];

// Step 2: Function to upload document
function uploadDocument() {
    let name = document.getElementById("docName").value;
    let file = document.getElementById("docFile").files[0];

    // Validation
    if (name === "" || !file) {
        document.getElementById("msg").innerText = "Please enter name and select file";
        return;
    }

    // Step 3: Create document object
    let doc = {
        docName: name,
        fileName: file.name
    };

    // Step 4: Store document
    documents.push(doc);
    localStorage.setItem("documents", JSON.stringify(documents));

    document.getElementById("msg").innerText = "✅ Document uploaded successfully";

    // Clear inputs
    document.getElementById("docName").value = "";
    document.getElementById("docFile").value = "";

    displayDocuments();
}

// Step 5: Display uploaded documents
function displayDocuments() {
    let list = document.getElementById("docList");
    list.innerHTML = "";

    documents.forEach((doc, index) => {
        let li = document.createElement("li");
        li.innerText = `${index + 1}. ${doc.docName} - ${doc.fileName}`;
        list.appendChild(li);
    });
}

// Step 6: Load documents on page refresh
displayDocuments();
