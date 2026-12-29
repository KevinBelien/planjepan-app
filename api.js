// The database the app talks to, and the key any visitor may use: both are public.
//
// A test names the stack on this computer in the address (?api=http://127.0.0.1:54321&key=...).
// Nothing else is taken from an address: a link can not send a page to somebody else's server.
const API = (() => {
  const cloud = {
    url: 'https://cuwegqkyoplqtfnkbkfi.supabase.co',
    key: 'sb_publishable_tsJK9aAGp8pjoEl8sCDegQ_N1clJ94t',
  };
  const query = new URLSearchParams(location.search);
  const local = query.get('api') || '';
  return /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(local)
    ? { url: local, key: query.get('key') || '' }
    : cloud;
})();
