import { eth } from 'web3';

function isValidKrakenIban(value) {
  if (typeof value !== 'string') {
    return false;
  }

  const iban = value.replace(/\s+/g, '').toUpperCase();
  if (!/^XE\d{2}ETHKRAKEN[0-9A-Z]+$/.test(iban)) {
    return false;
  }

  const rearranged = iban.slice(4) + iban.slice(0, 4);
  let remainder = 0;
  for (let index = 0; index < rearranged.length; index += 1) {
    const character = rearranged[index];
    const expanded = /[A-Z]/.test(character)
      ? String(character.charCodeAt(0) - 55)
      : character;
    for (let digitIndex = 0; digitIndex < expanded.length; digitIndex += 1) {
      remainder = (remainder * 10 + Number(expanded[digitIndex])) % 97;
    }
  }
  return remainder === 1;
}

export default function sendIbanTransaction(from, iban, amount, callback) {
  if (!isValidKrakenIban(iban)) {
    throw new Error('Invalid Kraken Ethereum IBAN');
  }
  return eth.sendIBANTransaction(from, iban, amount, callback);
}
