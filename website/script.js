function ipToNum(ip) {
  let p = ip.split('.').map(Number);
  return (p[0]*16777216)+(p[1]*65536)+(p[2]*256)+p[3];
}
function numToIp(num) {
  return [Math.floor(num/16777216)%256, Math.floor(num/65536)%256, Math.floor(num/256)%256, num%256].join('.');
}

function calc() {
  let ip = document.getElementById("ip").value;
  let cidr = parseInt(document.getElementById("cidr").value);
  let count = parseInt(document.getElementById("subnetsCount").value);

  let bits = Math.log2(count);
  let newCidr = cidr + bits;
  let totalNew = Math.pow(2, 32 - newCidr);
  let hosts = totalNew - 2;

  let ipNum = ipToNum(ip);
  let totalOld = Math.pow(2, 32 - cidr);
  let networkNum = Math.floor(ipNum / totalOld) * totalOld;

  document.getElementById("r-network").textContent = numToIp(networkNum) + "/" + cidr;
  document.getElementById("r-mask").textContent = numToIp(4294967295 - (totalOld - 1));
  document.getElementById("r-newmask").textContent = numToIp(4294967295 - (totalNew - 1)) + " /" + newCidr;
  document.getElementById("r-hosts").textContent = hosts;
  document.getElementById("result").style.display = "block";

  let html = "";
  for(let i=0; i<count; i++){
    let start = networkNum + (i * totalNew);
    let end = start + totalNew - 1;
    html += `<tr><td>${i+1}</td><td>${numToIp(start)}/${newCidr}</td><td>${numToIp(start+1)}</td><td>${numToIp(end-1)}</td><td>${numToIp(end)}</td></tr>`;
  }
  document.getElementById("subnetsBody").innerHTML = html;
  document.getElementById("subnetsTable").style.display = "block";
}