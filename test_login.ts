import axios from 'axios';
import { JSDOM } from 'jsdom';

async function testLogin() {
  const loginUrl = 'https://ums.paruluniversity.ac.in/Login.aspx';
  
  const loginPageResponse = await axios.get(loginUrl);
  const dom = new JSDOM(loginPageResponse.data);
  const document = dom.window.document;

  const params = new URLSearchParams();
  const inputs = document.querySelectorAll('input');
  inputs.forEach(input => {
    const type = input.getAttribute('type');
    const name = input.getAttribute('name');
    let value = input.getAttribute('value') || '';
    
    if (!name) return;
    if (type === 'submit') return;
    if (type === 'radio') return;
    if (type === 'text' || type === 'password') return;

    params.append(name, value);
  });

  params.append('rblRole', 'Student');
  params.append('txtUsername', '2403396160312');
  params.append('txtPassword', 'your_password_here'); // I will just check if it returns 200 or 302
  params.append('btnLogin', 'Login');

  const cookies = loginPageResponse.headers['set-cookie'];
  let cookieHeader = cookies ? cookies.map(c => c.split(';')[0]).join('; ') : '';

  try {
    const loginResponse = await axios.post(loginUrl, params, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Cookie': cookieHeader,
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        'Referer': loginUrl,
        'Origin': 'https://ums.paruluniversity.ac.in'
      },
      maxRedirects: 0, 
      validateStatus: (status) => status >= 200 && status < 400
    });

    console.log("Status:", loginResponse.status);
    console.log("Location:", loginResponse.headers.location);
    
    if (loginResponse.status === 200) {
      const body = loginResponse.data;
      if (body.includes("Invalid Username or Password")) {
        console.log("Invalid credentials message found.");
      } else {
        console.log("Login failed but no specific message found.");
      }
    }
  } catch (e: any) {
    console.error(e.message);
  }
}

testLogin();
