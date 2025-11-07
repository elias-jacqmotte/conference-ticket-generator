// Get required elements:
/* Buttons */
const submitButton = document.querySelector('button[type="submit"]');
const uploadButton = document.querySelector('.upload input[type="file"]');
const changeImageButton = document.querySelector('.change-image')
const removeImageButton = document.querySelector('.remove-image');

/* Image */
const previewImage = document.querySelector('.uploaded-image');

/* Fieldset */
const fieldSetDivs = document.querySelectorAll('fieldset > div');

/* Error handling */
const uploadForm = document.querySelector('.upload-form');
const textElement = uploadForm.querySelector('.info-msg > .msg');
const textInput = document.querySelectorAll('input[type="text"], input[type="email"]');

/* Display sections */
const mainSection = document.querySelectorAll('main section');

/* Display data */
const fullName = document.querySelectorAll('.full-name');
const githubAddress = document.getElementById('github-address');
const emailAddress = document.getElementById('email-address');
const userIcon = document.getElementById('user-icon');


/* Allowed filetypes */
const fileTypes = [
    "image/png", 
    "image/jpg",
    "image/jpeg",
]

/* Event listeners */
uploadButton.addEventListener('change', updateImage)
changeImageButton.addEventListener('click', (target) => {
    target.preventDefault();
    uploadButton.click()
})
removeImageButton.addEventListener('click', (target) => {
    target.preventDefault();

    fieldSetDivs[0].classList.remove('hidden');
    fieldSetDivs[1].classList.add('hidden');

    uploadButton.value = "";
    textElement.textContent = "Upload your photo (JPG or PNG, max size: 500KB).";
})

submitButton.addEventListener('click', (button) => {
    // Select input from email
    button.preventDefault();

    const inputFile = uploadForm.querySelector('* > input');
    let formValid = true;

    // Evaluate the email input:
    textInput.forEach( currInput => {
        // For each input check if the form is valid?
        if (currInput.validity.valid == false)
        {
            // Get the p element
            const errMsg = currInput.nextElementSibling;

            // Set error class to parent element.
            currInput.parentElement.classList.add('error');
            // Set the class to show the error line.
            errMsg.classList.remove('hidden');
            errMsg.hidden = false;

            formValid = false;
        } else {
            // Get the p element
            const errMsg = currInput.nextElementSibling;

            // Reset the error class to the parent element.
            currInput.parentElement.classList.remove('error');
            // Reset the class to hide the error line.
            errMsg.classList.add('hidden');
            errMsg.hidden = true;
        }
    });

    // if ( inputEmail.validity.valid == false ) {
    //     formValid = false;
    //     inputEmail.focus();
    //     emailError.classList.add('error');
    //     msg.classList.remove('hidden');
    // } else {
    //     emailError.classList.remove('error');
    //     msg.classList.add('hidden');
    // }

    // Evaluate the upload form
    if ( ( uploadForm.classList.contains == 'error' ) || ( inputFile.validity.valid == false ) ) {
        formValid = false;
        textElement.textContent = "Form is not valid!"
        uploadForm.classList.add('error');
        uploadForm.focus();
    }

    console.log(fullName)
    // Check if the from would be valid.
    if ( formValid == true )
    {
        // Set the correct data
        
        fullName.forEach( element => {
            element.textContent = textInput[0].value;
        } )
        emailAddress.textContent = textInput[1].value;
        githubAddress.textContent = textInput[2].value;
        userIcon.src = previewImage.src;
        if ( textInput[2].value == '' )
        {
            githubAddress.textContent = '';
            githubAddress.parentElement.classList.add('hidden');
            githubAddress.parentElement.hidden = true;
        }
        

        // Show the correct page
        mainSection[0].classList.add("hidden");
        mainSection[0].hidden = true;
        mainSection[1].classList.remove("hidden");
        mainSection[1].hidden = false;
    }
})


/* Function - Invert visibility of selected node */
function invertVisibility(node) {
    node.classList.toggle('hidden');
}

/* Function - updateImage */
function updateImage() {
    const selFile = uploadButton.files;
    const textElement = uploadForm.querySelector('.info-msg > .msg');

    /* If the selected file is valid and less than 500 KB */
    if (( fileTypes.includes(selFile[0].type) ) ) 
    {
        if ( ( selFile[0].size / 1024 ) <= 500 ) {
            previewImage.src = URL.createObjectURL(selFile[0]);
            fieldSetDivs[0].classList.add('hidden');
            fieldSetDivs[1].classList.remove('hidden');

            uploadForm.classList.remove('error');
            textElement.textContent = `Uploaded image: ${selFile[0].name}`

        } else {
            uploadForm.classList.add('error');
            textElement.textContent = "File too large. Please upload a photo under 500KB";
        }
    } else {
        uploadForm.classList.add('error');
        textElement.textContent = "Filetype not supported."
    }
}

// // File picker options
// const pickerOpts = {
//     types: [
//         {
//             description: "Images",
//             accept: {
//                 "image/*": [".png", ".jpeg", ".jpg"],
//             },
//         },
//     ],
//     excludeAcceptAllOption: true,
//     multiple: false,
// }

// let file;

// /* A press on the upload button */
// uploadButton.forEach((source) => {
//     source.addEventListener('click', async (target) => {
//         target.preventDefault();

//         try {
//             const fileHandle = await getFile();
//             console.log(fileHandle);

//             /* Get the file object from the handle */
//             file = await fileHandle.getFile();


//             const imageUrl = URL.createObjectURL(file);
//             previewImage.src = imageUrl;
//         } catch (err) {
//             console.error("File selection canceled or failed:", err);
//         }

//         fieldSetDivs.forEach( element => invertVisibility(element));
        
//     })
// })


// /* Asynchronous function - Get file from file picker */
// async function getFile() {
//     [fileHandle] = await window.showOpenFilePicker(pickerOpts);

//     return fileHandle;
// }

