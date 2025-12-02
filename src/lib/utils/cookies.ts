export const Cookies = {
  get(name: string) {
    // Corrected RegExp definition
    const regex = new RegExp(`(?:^|;\\s*)${name}=([^;]*)`);
    const match = document.cookie.match(regex);
    return match ? decodeURIComponent(match[1]) : null;
  },

  set(name: string, value: string, maxAgeSeconds: number) {
    // Ensure all directives are correctly concatenated as a single string
    document.cookie = `${name}=${encodeURIComponent(value)}; max-age=${maxAgeSeconds}; path=/; SameSite=Strict`;
    
    // Check your console after running this!
    console.log("Cookie Set Attempt:", document.cookie);
  },

  delete(name: string) {
    // max-age=0 immediately expires the cookie
    document.cookie = `${name}=; max-age=0; path=/; SameSite=Strict`;
  },
};