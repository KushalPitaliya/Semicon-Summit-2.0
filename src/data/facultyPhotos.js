/*
 * Faculty photos, as shown in the Organizing Committee section (pages/Committee.jsx).
 * The faculty dashboard shows the photo whose name matches the signed-in faculty.
 * When a photo changes on the committee page, update it here too.
 */
const FACULTY_PHOTOS = [
    ['Dr. Trushit Upadhyaya', '/images/members/1.Convener/Trushit sir -1.jpeg'],
    ['Dr. Upesh Patel', '/images/members/1.Convener/upeshPatel.jpg'],
    ['Dr. Arpita Patel', '/images/members/1.Convener/arpita maam-3.jpeg'],
    ['Dr. Hardik Modi', '/images/members/2.faculty coordinators/7. hardik sir.WEBP'],
    ['Dr. Killol Pandya', '/images/members/2.faculty coordinators/2. killol sir.WEBP'],
    ['Dr. Sagar Patel', '/images/members/2.faculty coordinators/1. sagar sir.WEBP'],
    ['Dr. Dharmendra Chauhan', '/images/members/2.faculty coordinators/6. dharmwndra sir.WEBP'],
    ['Dr. Manthan Manavadaria', '/images/members/3.faculty co-coordinators/manthan sir.WEBP'],
    ['Dr. Poonam Thanki', '/images/members/2.faculty coordinators/5. poonam maam.WEBP'],
    ['Dr. Brijesh Kundaliya', '/images/members/2.faculty coordinators/8. brijesh sir.jpeg'],
    ['Dr. Miral Desai', '/images/members/2.faculty coordinators/3. miral sir.WEBP'],
    ['Dr. Dhara Patel', '/images/members/3.faculty co-coordinators/dhara patel.WEBP'],
    ['Dr. Kanwar Preet Kaur', '/images/members/3.faculty co-coordinators/kanwar maam.WEBP'],
    ['Dr. Tigmashu Patel', '/images/members/3.faculty co-coordinators/tigmanshu sir.WEBP'],
    ['Prof. Vishal Shah', '/images/members/2.faculty coordinators/10. vishal sir.WEBP'],
    ['Prof. Dhara Pomal', '/images/members/3.faculty co-coordinators/dhara pomal.jpg'],
    ['Prof. Dhruvika Sonar', '/images/members/3.faculty co-coordinators/dhruvika maam.jpeg'],
];

/** "Dr. Upesh Patel" -> "upesh patel": no titles, case or extra spaces. */
const normalise = (name = '') => name
    .toLowerCase()
    .replace(/^(dr|prof|mr|mrs|ms)\.?\s+/, '')
    .replace(/\s+/g, ' ')
    .trim();

/** The committee photo for a faculty member's name, or null. */
export const facultyPhotoFor = (name) => {
    const key = normalise(name);
    if (!key) return null;
    const match = FACULTY_PHOTOS.find(([n]) => normalise(n) === key);
    return match ? match[1] : null;
};
