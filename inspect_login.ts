import axios from 'axios';
import { JSDOM } from 'jsdom';

async function test() {
  const res = await axios.get('https://ums.paruluniversity.ac.in/Login.aspx');
  const dom = new JSDOM(res.data);
  const inputs = dom.window.document.querySelectorAll('input');
  inputs.forEach(i => {
    console.log(`name: ${i.name}, type: ${i.type}, value: ${i.value}`);
  });
}
test();
