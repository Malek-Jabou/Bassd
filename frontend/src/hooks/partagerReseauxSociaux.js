export default function partagerSurResaux() {
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent("Découvre mes goûts musicaux !");

  return {
    partagerSurFacebook: () => {
        const urlFacebook = encodeURIComponent(window.location.href)
        window.open(
        `https://www.facebook.com/sharer/sharer.php?u=https://monsite.com/`,
        "_blank",
        "noopener,noreferrer"
      )
    },

    partagerSurX: () =>
      window.open(
        `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
        "_blank",
        "noopener,noreferrer"
      ),

    partagerSurWhatsApp: () =>
      window.open(
        `https://wa.me/?text=${text}%20${url}`,
        "_blank",
        "noopener,noreferrer"
      ),
  };
}