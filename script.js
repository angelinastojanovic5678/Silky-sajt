

var brojKolona = 0;
const imageArr = ["haljina-1.jpg","pantalone-1.jpg" , "majica-1.jpg","torba-1.jpg", "kaput-1.jpg", "haljina-2.jpg" , "štikle-1.jpg", "jakna-1.jpg", "mindjuše-1.jpg", "dzemper.jpg", "haljina-3.jpg", "torba-2.jpg"];

function index()
{
	alert("Thanks for the purchase");
	window.open("index.html","_self");
	clearuj();
}
function napravi(x)
{
	var amountOfProduct = document.getElementById("amountOfProduct"+x);
	if(parseFloat(amountOfProduct.value) <= 0)
	{
		alert("The amount of items is invalid");
		amountOfProduct.value = 1;
	}
	else if (amountOfProduct.value.includes("e"))
	{
		alert("ne moze");
	}
	else
	{
		let add = confirm("Add this item to the cart?");
		if(add)
		{
			var nameOfProduct = document.getElementById("nameOfProduct"+x);
			localStorage.setItem("nameOfProduct"+x, nameOfProduct.innerHTML);
			var priceOfProduct = document.getElementById("priceOfProduct"+x);
			localStorage.setItem("priceOfProduct"+x, priceOfProduct.innerHTML);
			localStorage.setItem("amountOfProduct"+x, amountOfProduct.value);
		}
		else
		{
			
		}
	}
}

function amountChange(x)
{
	
	localStorage.setItem("amountOfProduct"+x, document.getElementById("amountChangeID"+x).value);
	finalPrice();
}

function clearuj() 
{
	localStorage.clear();
}


function tableHead()
{
	
		var table = document.getElementById("cart-table");
	
			var pred = table.insertRow(0);
			pred.className ="cart-row";
			var hCell1 = pred.insertCell(0);
			var hCell2 = pred.insertCell(1);
			var hCell3 = pred.insertCell(2);
			var hCell4 = pred.insertCell(3);
			var hCell5 = pred.insertCell(4);
			hCell1.innerHTML = "Remove";
			hCell2.innerHTML = "Image";
			hCell3.innerHTML = "Product";
			hCell4.innerHTML = "Price";
			hCell5.innerHTML = "Quantity";
}
function dodajRed()
{
	var nameOfProductNiz = new Array(localStorage.length/3);
	for(let i =0; i<localStorage.length*4;i++)
	{
		
		var nameOfProduct = "nameOfProduct"+(i+1);
		
		if(nameOfProduct in localStorage)
		{
			nameOfProductNiz[i] = localStorage.getItem(nameOfProduct);
			
		}
		else
		{
			
		}
	}
	
	var priceOfProductNiz = new Array(localStorage.length/3);
	
	for(let i =0; i<localStorage.length*4;i++)
	{
		
		var priceOfProduct = "priceOfProduct"+(i+1);
		
		if(priceOfProduct in localStorage)
		{
			priceOfProductNiz[i] = localStorage.getItem(priceOfProduct);
			
			
		}
		else
		{
			
		}
	}
	
	

	var table = document.getElementById("cart-table");

	for(let i=0;i<nameOfProductNiz.length;i++)
	{
	if(nameOfProductNiz[i] === undefined)
		{ 
			
		} 
	else 
		{	
			var val = i+1;
			var red = table.insertRow(0);
			red.className ="cart-row";
			var cell1 = red.insertCell(0);
			var cell2 = red.insertCell(1);
			var cell3 = red.insertCell(2);
			var cell4 = red.insertCell(3);
			var cell5 = red.insertCell(4);
			cell1.innerHTML = '<button class="removeDugme" onclick="removeRow('+ val + ')"><i class="fa-solid fa-circle-xmark"></i></button>';
			cell2.innerHTML = '<img src="IMG\\'+imageArr[i]+'"></img>';
			cell3.innerHTML = nameOfProductNiz[i];
			cell4.innerHTML = "€ "+ priceOfProductNiz[i];
			cell5.innerHTML = '<input type="number" id="amountChangeID'+ val +'" value="'+ localStorage.getItem("amountOfProduct"+val)+'" onchange="amountChange(' + val + ')">';
			
		}
	}
	brojKolona = val;
}

function dodajCheckout()
{
	
	var nameOfProductNiz = new Array(localStorage.length/3);
	for(i =0; i<localStorage.length*4;i++)
	{
		
		var nameOfProduct = "nameOfProduct"+(i+1);
		
		if(nameOfProduct in localStorage)
		{
			nameOfProductNiz[i] = localStorage.getItem(nameOfProduct);
			
		}
		else
		{
			
		}
	}
	
	var priceOfProductNiz = new Array(localStorage.length/3);
	
	for(i =0; i<localStorage.length*4;i++)
	{
		
		var priceOfProduct = "priceOfProduct"+(i+1);
		
		if(priceOfProduct in localStorage)
		{
			priceOfProductNiz[i] = localStorage.getItem(priceOfProduct);
			
			
		}
		else
		{
			
		}
	}

	for(i=0;i<nameOfProductNiz.length;i++)
	{
	if(nameOfProductNiz[i] === undefined)
		{ 
			
		} 
	else 
		{	
			var val = i+1;
			var ul = document.getElementById("checkout");
			var div = document.getElementById("order-summary")
			var name = nameOfProductNiz[i];
			
			var price = priceOfProductNiz[i].replace(',','');
			var amount = localStorage.getItem("amountOfProduct"+val);
			var priceXamount = price * amount;
			
			var li1 = document.createElement('li');
				
			li1.appendChild(document.createTextNode(name + " x" + amount + " = €" + priceXamount));
			div.appendChild(li1)
			
				
				
				
		}
		
	}
	brojKolona = val;
}

function finalPrice()
{
	totalPrice=0;
	for(let i = 1; i<=brojKolona; i++)
	{
		if(localStorage.getItem("priceOfProduct"+i) == null)
		{
		}
		else
		{
			var cena = parseFloat(localStorage.getItem("priceOfProduct"+i).replace(',',''));
			var kolicina = parseFloat(localStorage.getItem("amountOfProduct"+i).replace(',',''));
			if(kolicina <= 0)
			{
				removeRow(i);
			}
			else
			{
				totalPrice += cena * kolicina;
				document.getElementById("cart-total-price").innerHTML = "€ " + totalPrice;
			}
			
		}
		
	}
	
	
}

function removeRow(x)
{	
	
	var removeDugme = document.getElementsByClassName("removeDugme")[0];
	removeDugme.closest("tr").remove();
	localStorage.removeItem("nameOfProduct"+x);
	localStorage.removeItem("priceOfProduct"+x);
	localStorage.removeItem("amountOfProduct"+x);
	location.reload();
}

function information()
{
	var name = document.getElementById("name").value;
	var email = document.getElementById("email").value;
	var address = document.getElementById("address").value;
	var city = document.getElementById("city").value;
	var zip = document.getElementById("zip").value;
	var payment = document.getElementById("payment").value;
	
	
	
	localStorage.setItem("name", name);
	localStorage.setItem("email", email);
	localStorage.setItem("adress", address);
	localStorage.setItem("city", city);
	localStorage.setItem("zip", zip);
	localStorage.setItem("payment", payment);
}


function receiptOpen()
{
	if(name.value == "" || email.value == "" || address.value == "" || city.value == "" || zip.value == "" || payment.value == "")
	{
		alert("Please fill all of the required fields");
	}
	else
	{
		window.open("receipt.html","_self");
	}
}



function receipt()
{
	
	var nameOfProductNiz = new Array((localStorage.length-6)/3);
	for(i =0; i<localStorage.length*4;i++)
	{
		
		var nameOfProduct = "nameOfProduct"+(i+1);
		
		if(nameOfProduct in localStorage)
		{
			nameOfProductNiz[i] = localStorage.getItem(nameOfProduct);
			
		}
		else
		{
			
		}
	}
	
	var priceOfProductNiz = new Array((localStorage.length-6)/3);
	
	for(i =0; i<localStorage.length*4;i++)
	{
		
		var priceOfProduct = "priceOfProduct"+(i+1);
		
		if(priceOfProduct in localStorage)
		{
			priceOfProductNiz[i] = localStorage.getItem(priceOfProduct);
			
			
		}
		else
		{
			
		}
	}
			var div = document.getElementById("receipt");
			
			var ime = localStorage.getItem("name");
			var email = localStorage.getItem("email");
			var address = localStorage.getItem("adress");
			var city = localStorage.getItem("city");
			var zip = localStorage.getItem("zip");
			var payment = localStorage.getItem("payment");
			
			var imeP = document.createElement('p');
			imeP.appendChild(document.createTextNode("Your name: " + ime));
			div.appendChild(imeP);
			
			var emailP = document.createElement('p');
			emailP.appendChild(document.createTextNode("Your email address: " + email));
			div.appendChild(emailP);
			
			var addressP = document.createElement('p');
			addressP.appendChild(document.createTextNode("Your address and zip code: " + address + " " + zip));
			div.appendChild(addressP);
			
			var addressP = document.createElement('p');
			addressP.appendChild(document.createTextNode("Method of payment: " + payment));
			div.appendChild(addressP);

			var tekst = document.createElement('p');
			tekst.appendChild(document.createTextNode("Your order:"));
			div.appendChild(tekst);

			var home = document.createElement('button');
			home.appendChild(document.createTextNode("Your order:"));
			div.appendChild(tekst);
			
			
			
	for(i=0;i<nameOfProductNiz.length;i++)
	{
	if(nameOfProductNiz[i] === undefined)
		{ 
			
		} 
	else 
		{	
			var val = i+1;
			
			
			
			var name = nameOfProductNiz[i];
			var price = priceOfProductNiz[i].replace(',','');
			var amount = localStorage.getItem("amountOfProduct"+val);
			var priceXamount = price * amount;
			
			var p = document.createElement('p');
			p.appendChild(document.createTextNode(name + " x" + amount + " = €" + priceXamount));
			
			div.appendChild(p);
			
		}
		
	}
	brojKolona = val;
	window.onbeforeunload = index;
}



