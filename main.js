function track(event) {
    var product = {
        123456: {
            id: "123432456",
            name: "iPhone 12",
            status: "Delivered",
        },
        234567: {
            id: "234543678",
            name: "Samsung Galaxy S21",
            status: "Out for delivery",
        },
        345678: {
            id: "345654789",
            name: "Google Pixel 5",
            status: "In transit",
        },
        456789: {
            id: "456765890",
            name: "OnePlus 9 Pro",
            status: "Shipped",
        },
        567890: {
            id: "567876901",
            name: "Sony Xperia 1 III",
            status: "Delivered",
        },
        678901: {
            id: "678987012",
            name: "Apple Watch Series 6",
            status: "Delivered",
        },
        789012: {
            id: "789098123",
            name: "Xiaomi Mi 11",
            status: "In transit",
        },
        890123: {
            id: "890109234",
            name: "Huawei P40 Pro",
            status: "Shipped",
        },
        901234: {
            id: "901210345",
            name: "LG Velvet",
            status: "Out for delivery",
        },
        101112: {
            id: "101113456",
            name: "Motorola Edge+",
            status: "Delivered",
        }
    }

    var trackingId = document.getElementById('trackingId').value;

    if (!Number.isInteger(Number(trackingId))) {
        alert("Please enter a valid tracking number (integer).");
    }
    else if (trackingId.length !== 6) {
        alert("Please enter a 6-digit number.");
    }
    else if (product[trackingId]) {
        document.querySelector('.detail').classList.remove('hidden');
        document.getElementById('productId').innerText = product[trackingId].id;
        document.getElementById('productName').innerText = product[trackingId].name;
        document.getElementById('productStatus').innerText = product[trackingId].status;
    }
    else {
        document.querySelector('.detail').classList.add('hidden');
        alert("Sorry, your tracking attempt was not successful. Please check your tracking number.");
    }

}