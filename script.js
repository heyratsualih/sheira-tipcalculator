const billInput = document.getElementById('bill');
const tippercentInput = document.getElementById('tip');
const tipAmountDisplay = document.getElementById('tipAmountDisplay');
const tottalAmountDisplay = document.getElementById('tottalAmountDisplay');

const calculatetip = () => {
  const rawBill = parseFloat(billInput.value);
  const rawtippercent = parseFloat(tippercentInput.value);
  const bill = Number.isNaN(rawBill) === true ? 0 : rawBill;
  const tippercent = Number.isNaN(rawtippercent) === true ? 0 : rawtippercent;
  const tipAmount = bill * (tippercent / 100);
  const tottalAmount = bill + tipAmount;
  tipAmountDisplay.textContent = `$${tipAmount.toFixed(2)}`;
  tottalAmountDisplay.textContent = `$${tottalAmount.toFixed(2)}`;
};

billInput.addEventListener('input', calculatetip);
tippercentInput.addEventListener('input', calculatetip);