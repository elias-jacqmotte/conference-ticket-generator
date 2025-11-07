# Frontend Mentor - Conference ticket generator solution

This is a solution to the [Conference ticket generator challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/conference-ticket-generator-oq5gFIU12w). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Complete the form with their details
- Receive form validation messages if:
  - Any field is missed
  - The email address is not formatted correctly
  - The avatar upload is too big or the wrong image format
- Complete the form only using their keyboard
- Have inputs, form field hints, and error messages announced on their screen reader
- See the generated conference ticket when they successfully submit the form
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

#### Mobile design

![Mobile design form](./assets/images/finished_product/mobile-design-form.png)
![Mobile design ticket](./assets/images/finished_product/mobile-design-ticket.png)

#### Desktop design
![Desktop design form](./assets/images/finished_product/desktop-design-form.png)
![Desktop design ticket](./assets/images/finished_product/desktop-design-ticket.png)

#### Error state
![Error state](./assets/images/finished_product/state-error.png)

#### Complete form
![Complete form](./assets/images/finished_product/state-form-complete-desktop.png)

### Links

- Live Site URL: [Github pages](https://elias-jacqmotte.github.io/conference-ticket-generator/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [Next.js](https://nextjs.org/) - React framework
- [Styled Components](https://styled-components.com/) - For styles

**Note: These are just examples. Delete this note and replace the list above with your own choices**

### What I learned

I have had a lot of trouble finding the correct way to implement the background images. Since these are splitted of into their own container, and some images were very large, the cropping looked weird.  
Firstly I tried to use `overflow` on the image element. But this has no effect. It needs to be on the parent container.  
Also because of my CSS reset, the maximum width of the images was set to the width of the container. This would result in cropping which is not ideal.  
After asking ChatGPT, I understood what I did wrong.  

I have set my container to be maximum 100vw big, and have an overflow of hidden. This will make sure that everything which is bigger than 100vw, will be hidden.  
On the image itself, I have set the width to 'auto' and the height to `100vh` to match the maximum height of the page.

The whole project of itself was quite difficult.  
I firstly tried the wrong way to access the file system on the computer. I had used an implementation I had found on a forum to call this, but I had forgotten the input "file" exists as well.  
Implementing this input took a while, since it needs to be completely hidden, since it is hideous.  

Once everything was in place I had some issues scaling the webpage to a larger viewport size.  
Since the ticket and background elements would go all over the place. 
Once I had set the position absolutes correctly (as percentages and rems) this issue was fixed.

The upload avatar element in itself was not easy to create as well, since it needs to change when the user has selected a file.  
The button work in JS could get some additional work, but it functionally works.

I was quick in resolving the problems which were occuring when hovering/focussing.  
When focused another "border" needs to be added to certain elements.
To resolve this, I have inherintly set the original elements to have a border, and when hovered added an outline to it.  
For the div containing the element it was a bit more difficult to get it setup. I had to use the ":focus-within" pseudo-class for this to work.  
When hovering the background color change was easy.

### Continued development

I would like to improve the JS part of this challenge a bit more.  
Also I would like this challenge in React, to see how the data can be easily integrated into the page.

## Author

- Frontend Mentor - [@eliasjacqmotte](https://www.frontendmentor.io/profile/elias-jacqmotte)