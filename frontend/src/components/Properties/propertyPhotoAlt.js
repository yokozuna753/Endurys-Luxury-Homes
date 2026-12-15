// The data has no caption for a photo, so the text names the property and the photo's
// place in the set instead of guessing what it shows.
export function getPropertyPhotoAlt(property, photoIndex) {
  const photoNumber = photoIndex + 1;
  const photoCount = property.images.length;
  return `${property.address}, photo ${photoNumber} of ${photoCount}`;
}
