function generateContent(){

let business =
document.getElementById("business").value;

let platform =
document.getElementById("platform").value;

if(!business){
alert("Enter business type");
return;
}

let content = `
🚀 ${business}

Platform: ${platform}

Grow your brand faster with powerful marketing strategies.

✅ Increase Engagement
✅ More Customers
✅ Better Results

#${business.replace(/\s/g,"")}
#Marketing
#SocialCraftAI
`;

document.getElementById("result").value =
content;

}