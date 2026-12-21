function add(){
    const name = document.getElementById("pname").value;
    const qty = Number(document.getElementById("qty").value);
    const price = Number(document.getElementById("pri").value);
    const subtotal = qty * price;

    const tbody = document.getElementById("tbody");
    const no = tbody.rows.length; // hiện có hàng Total nên sản phẩm đầu tiên là số 1

    addRow(no, name, qty, price, subtotal);
    Total(subtotal);
}

function addRow(No, name, qty, price, total) {
    const tbody = document.getElementById("tbody");
    const row = tbody.insertRow(tbody.rows.length - 1);

    row.insertCell().textContent = No;
    row.insertCell().textContent = name;
    row.insertCell().textContent = qty;
    row.insertCell().textContent = price;
    row.insertCell().textContent = total;
}


function Total(subtotal) {
    const cell = document.getElementById("total");
    cell.textContent = Number(cell.textContent) + subtotal;
}

function cancel() {
    document.getElementById("frm").reset();
    document.getElementById("pname").focus();
}
