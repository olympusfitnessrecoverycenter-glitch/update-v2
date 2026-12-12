export const site = {
  name: "Olympus Fitness & Recovery",
  shortName: "OLYMPUS",
  location: "Shakar Nagar, Bengaluru",
  whatsappNumber: "919945552130",
  phoneDisplay: "+91 99455 52130",
  openNote: "Open 7 days a week · Walk-ins welcome",
  instagram: "https://www.instagram.com/olympusfitnessandrecovery/",
  facebook: "https://www.facebook.com/profile.php?id=61578509218450",
};

export function whatsappLink(message = "Hi Olympus, I'd like to know more about your experiences.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Current session offer. Change the numbers here and every page updates.
export const offer = {
  label: "December launch offer",
  session: "20-minute session",
  detail: "15 min sauna + 5 min guided cold plunge",
  regular: 999,
  member: 799,
  firstVisit: 699,
};

export const rupee = (n: number) => `₹${n.toLocaleString("en-IN")}`;
