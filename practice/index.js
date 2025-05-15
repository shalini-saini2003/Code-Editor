//judge0 code just mapping the language with their id provided by api


const languageCodeMap={
    cpp:54,
    python:92,
    javascript:93,
    java:91,
}

const code=`
#include<iostream>
using namespace std;
int main(){
    int a,b;
    cin>>a>>b;
    cout<<a+b<<endl;
    return 0;
}
`
const input="10 12";

const url = 'https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=true&wait=false&fields=*';
const options = {
	method: 'POST',
	headers: {
		'x-rapidapi-key': '4986cd4232mshaf02be2ba181e9fp1aef12jsn12767389becb',
		'x-rapidapi-host': 'judge0-ce.p.rapidapi.com',
		'Content-Type': 'application/json'
	},
	body:JSON.stringify({
		language_id:54 ,
		source_code: btoa(code),
		stdin: btoa(input)
	})
};

async function callAPI(){
    console.log("Hello");
    try{
        const response =await fetch(url,options);
        const result=await response.json();
        const tokenId=result.token;
        let statusCode=2;
        //2 means process  and 1 is in queue
        while(statusCode===2 || statusCode===1){
           let  result=await getSubmission(tokenId);
           statusCode=result.status_id; //1=14
           console.log(result.status,{result});
        }

    }
    catch(err){
        console.log("Error Occured",{err});
    }
}

// callAPI();

async function getSubmission(tokenId){
    const url = `https://judge0-ce.p.rapidapi.com/submissions/${tokenId}?base64_encoded=true&fields=*`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '4986cd4232mshaf02be2ba181e9fp1aef12jsn12767389becb',
		'x-rapidapi-host': 'judge0-ce.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const text = await response.text();
    const result = JSON.parse(text);
	return result;
} catch (error) {
	console.error({error});
}
}

// getSubmission("761ec613-6723-49d4-9c04-9b56c29599bc");
console.log(atob(`MjIK`));

// try {
// 	const response = await fetch(url, options);
// 	const result = await response.text();
// 	console.log(result);
// } catch (error) {
// 	console.error(error);
// }