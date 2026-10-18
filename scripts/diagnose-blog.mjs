async function check() {
  const res = await fetch("http://localhost:3005/blog");
  const html = await res.text();
  const links = [];
  const regex = /href="(\/blog\/[^"]+)"/g;
  let match;
  while ((match = regex.exec(html)) !== null) {
    links.push(match[1]);
  }
  console.log("Unique blog links on /blog page:", [...new Set(links)]);
}

check();

