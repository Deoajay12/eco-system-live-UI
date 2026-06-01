const getApiResponse = (value) => {
  let data = [];
  let navbarData = {};
  let bannerData = {};
  let videoData = {};
  let aboutData = {};
  let culturalData = {};
  let speckersData = {};
  let addressData = {};
  let galleryData = {};
  let partnersData = {};
  let overAllData = {};
  overAllData = value;
  if (value?.json?.sections) {
    data = value.json.sections;
    if (data.length > 0) {
      data.forEach((element) => {
        if (element.id === 1) {
          navbarData = element;
        }
        if (element.id === 2) {
          if (element.images) {
            element.images.forEach((value) => {
              if (value.imageUrl) {
                element = {
                  ...element,
                  imageUrl: value.imageUrl,
                  imageName: value.imageName,
                  image: value.image,
                };
              }
            });
          }
          bannerData = element;
        }
        if (element.id === 3) {
          if (element.images) {
            element.images.forEach((value) => {
              if (value.imageUrl) {
                element = {
                  ...element,
                  videoThumbnailUrl: value.imageUrl,
                  videoThumbnailImageName: value.imageName,
                  videoThumbnail: value.image,
                };
              }
            });
          }
          videoData = element;
        }
        if (element.id === 4) {
          if (element.images) {
            element.images.forEach((value) => {
              if (value.imageUrl) {
                element = {
                  ...element,
                  aboutImageUrl: value.imageUrl,
                  aboutImageName: value.imageName,
                  aboutImage: value.image,
                };
              }
            });
          }
          aboutData = element;
        }
        if (element.id === 5) {
          if (element.images) {
            const mutableCultural = element.culturals.map((service) => ({
              ...service,
            }));

            element.images.forEach((value, index) => {
              if (value.imageUrl && mutableCultural[index]) {
                mutableCultural[index].culturalImageUrl = value.imageUrl;
                mutableCultural[index].culturalImageName = value.imageName;
                mutableCultural[index].culturalImage = value.image;
              }
            });
            element = {
              ...element,
              culturals: mutableCultural,
            };
          }
          culturalData = element;
        }
        if (element.id === 6) {
          if (element.images) {
            element.images.forEach((value) => {
              if (value.imageUrl) {
                element = {
                  ...element,
                  imageUrl: value.imageUrl,
                  imageName: value.imageName,
                  image: value.image,
                };
              }
            });
          }
          speckersData = element;
        }
        if (element.id === 7) {
          if (element.images) {
            element.images.forEach((value) => {
              if (value.imageUrl) {
                element = {
                  ...element,
                  addressImageUrl: value.imageUrl,
                  addressImageName: value.imageName,
                  addressImage: value.image,
                };
              }
            });
          }
          addressData = element;
        }
        if (element.id === 8) {
          if (element.images) {
            element.images.forEach((value) => {
              if (value.imageUrl) {
                element = {
                  ...element,
                  imageUrl: value.imageUrl,
                  imageName: value.imageName,
                  image: value.image,
                };
              }
            });
          }
          galleryData = element;
        }
        if (element.id === 9) {
          if (element.images) {
            element.partners.forEach((partnerList, mainIndex) => {
              let img = [];
              element.images.forEach((value) => {
                if (value.imageType === mainIndex + 1 && value.imageUrl) {
                  img.push(value);
                  // mutablePartners[index].imageUrl = value.imageUrl;
                  // mutablePartners[index].imageName = value.imageName;
                  // mutablePartners[index].image = value.image;
                }
              });
              partnerList.images = img;
            });
            // const mutablePartners = element.partners.map((service) => ({
            //   ...service,
            // }));
            // element.images.forEach((value, index) => {
            //   if (
            //     value.imageType === `partners${mainIndex + 1}${index + 1}` &&
            //     value.imageUrl &&
            //     mutablePartners[index]
            //   ) {
            //     mutablePartners[index].imageUrl = value.imageUrl;
            //     mutablePartners[index].imageName = value.imageName;
            //     mutablePartners[index].image = value.image;
            //   }
            // });
            // element = {
            //   ...element,
            //   partners: mutablePartners,
            // };
          }
          partnersData = element;
        }
        // if (element.id === 4) {
        //   videoData = element;
        // }
        // if (element.id === 5) {
        //   footerData = element;
        // }
        // if (element.id === 6) {
        //   if (element.images) {
        //     const mutableServices = element.services.map((service) => ({
        //       ...service,
        //     }));
        //     element.images.forEach((value, index) => {
        //       if (
        //         value.imageType === "serviceImage" &&
        //         value.imageUrl &&
        //         mutableServices[index]
        //       ) {
        //         mutableServices[index].imageUrl = value.imageUrl;
        //         mutableServices[index].imageName = value.imageName;
        //         mutableServices[index].image = value.image;
        //       }
        //     });
        //     element = {
        //       ...element,
        //       services: mutableServices,
        //     };
        //   }
        //   serviceData = element;
        // }
        // if (element.id === 7) {
        //   if (element.images) {
        //     const mutableGallery = element.gallerys.map((service) => ({
        //       ...service,
        //     }));
        //     element.images.forEach((value, index) => {
        //       if (
        //         value.imageType === "galleryImage" &&
        //         value.imageUrl &&
        //         mutableGallery[index]
        //       ) {
        //         mutableGallery[index].imageUrl = value.imageUrl;
        //         mutableGallery[index].imageName = value.imageName;
        //         mutableGallery[index].image = value.image;
        //       }
        //     });
        //     element = {
        //       ...element,
        //       gallerys: mutableGallery,
        //     };
        //   }
        //   galleryData = element;
        // }
        // if (element.id === 8) {
        //   if (element.images) {
        //     element.images.forEach((value) => {
        //       if (value.imageType === "Professional1" && value.imageUrl) {
        //         element = {
        //           ...element,
        //           professional1ImageURL: value.imageUrl,
        //           professional1ImageName: value.imageName,
        //           professional1Image: value.image,
        //         };
        //       }
        //       if (value.imageType === "Professional2" && value.imageUrl) {
        //         element = {
        //           ...element,
        //           professional2ImageURL: value.imageUrl,
        //           professional2ImageName: value.imageName,
        //           professional2Image: value.image,
        //         };
        //       }
        //       if (value.imageType === "Professional3" && value.imageUrl) {
        //         element = {
        //           ...element,
        //           professional3ImageURL: value.imageUrl,
        //           professional3ImageName: value.imageName,
        //           professional3Image: value.image,
        //         };
        //       }
        //     });
        //   }
        //   experiencesData = element;
        // }
        // if (element.id === 9) {
        //   if (element.images) {
        //     const mutableMatrix = element.matrix.map((service) => ({
        //       ...service,
        //     }));
        //     element.images.forEach((value, index) => {
        //       if (
        //         value.imageType === "matrixImage" &&
        //         value.imageUrl &&
        //         mutableMatrix[index]
        //       ) {
        //         mutableMatrix[index].imageUrl = value.imageUrl;
        //         mutableMatrix[index].imageName = value.imageName;
        //         mutableMatrix[index].image = value.image;
        //       }
        //     });
        //     element = {
        //       ...element,
        //       matrix: mutableMatrix,
        //     };
        //   }
        //   matrixData = element;
        // }
        // if (element.id === 10) {
        //   if (element.images) {
        //     const mutableBlog = element.blog.map((service) => ({
        //       ...service,
        //     }));
        //     element.images.forEach((value, index) => {
        //       if (
        //         value.imageType === "blogImage" &&
        //         value.imageUrl &&
        //         mutableBlog[index]
        //       ) {
        //         mutableBlog[index].imageUrl = value.imageUrl;
        //         mutableBlog[index].imageName = value.imageName;
        //         mutableBlog[index].image = value.image;
        //       }
        //     });
        //     element = {
        //       ...element,
        //       blog: mutableBlog,
        //     };
        //   }
        //   blogData = element;
        // }
        // if (element.id === 11) {
        //   if (element.images) {
        //     const mutableCredentialsAffiliations =
        //       element.credentialsAffiliations.map((service) => ({
        //         ...service,
        //       }));
        //     element.images.forEach((value, index) => {
        //       if (
        //         value.imageType === "credentialsAffiliationsImage" &&
        //         value.imageUrl &&
        //         mutableCredentialsAffiliations[index]
        //       ) {
        //         mutableCredentialsAffiliations[index].imageUrl = value.imageUrl;
        //         mutableCredentialsAffiliations[index].imageName =
        //           value.imageName;
        //         mutableCredentialsAffiliations[index].image = value.image;
        //       }
        //     });
        //     element = {
        //       ...element,
        //       credentialsAffiliations: mutableCredentialsAffiliations,
        //     };
        //   }
        //   credentialsAffiliationsData = element;
        // }
      });
    }
  }
  return {
    overAllData: overAllData,
    sectionData: data,
    navbarData: navbarData,
    bannerData: bannerData,
    videoData: videoData,
    aboutData: aboutData,
    speckersData: speckersData,
    addressData: addressData,
    culturalData: culturalData,
    galleryData: galleryData,
    partnersData: partnersData,
  };
};
const handleDataVersion = (sectionData, data) => {
  let value = sectionData.filter((item) => item.id === data.id);
  if (value.length === 0) {
    let dat = [...sectionData, data];
    return dat;
  } else if (value.length === 1) {
    let val = sectionData.map((item) => (item.id === data.id ? data : item));
    return val;
  }
};

export { getApiResponse, handleDataVersion };
