import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import ApiError from "../../utils/ApiError.js";
import cloudinary from "../../config/cloudinary.js";
import HomeService from "./home.service.js";
import uploadImage from "../../utils/uploadImage.js";

class HomeController {

  getHome = asyncHandler(async (req, res) => {
    const home = await HomeService.getHome();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Home data fetched successfully.",
        home
      )
    );
  });

  createHome = asyncHandler(async (req, res) => {
    const home = await HomeService.createHome(req.body);

    return res.status(201).json(
      new ApiResponse(
        201,
        "Home created successfully.",
        home
      )
    );
  });

  updateHeroSettings = asyncHandler(async (req, res) => {
    const home = await HomeService.updateHeroSettings(req.body);

    return res.status(200).json(
      new ApiResponse(
        200,
        "Hero settings updated successfully.",
        home
      )
    );
  });

addHeroSlide = asyncHandler(async (req, res) => {

  console.log("========== HERO UPLOAD ==========");
  console.log("Body:", req.body);
  console.log("File:", req.file);

  if (!req.file) {
    throw new ApiError(400, "Hero image is required.");
  }

  const image = await uploadImage(
    req.file.path,
    "ngo/home/hero"
  );

  console.log("Cloudinary Upload Success:", image);

  const home = await HomeService.addHeroSlide({
    ...req.body,
    image,
  });

  return res.status(201).json(
    new ApiResponse(
      201,
      "Hero slide added successfully.",
      home
    )
  );
});

  updateHeroSlide = asyncHandler(async (req, res) => {

  const home = await HomeService.getHome();

  const slide = home.hero.slides.id(req.params.slideId);

  if (!slide) {
    throw new ApiError(404, "Hero slide not found.");
  }

  let data = {
    ...req.body,
  };

  if (req.file) {

    // Delete old Cloudinary image
    if (slide.image?.publicId) {

      const deleted = await cloudinary.uploader.destroy(
        slide.image.publicId
      );

      console.log("Cloudinary Delete:", deleted);
    }

    // Upload new image
    const image = await uploadImage(
      req.file.path,
      "ngo/home/hero"
    );

    data.image = image;
  }

  const hero = await HomeService.updateHeroSlide(
    req.params.slideId,
    data
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      "Hero updated successfully.",
      hero
    )
  );
});

  /**
   * DELETE /api/v1/home/hero/slide/:slideId
   */
deleteHeroSlide = asyncHandler(async (req, res) => {

  const home = await HomeService.getHome();

  const slide = home.hero.slides.id(req.params.slideId);

  if (!slide) {
    throw new ApiError(404, "Hero slide not found.");
  }

  if (slide.image?.publicId) {

    const deleted = await cloudinary.uploader.destroy(
      slide.image.publicId
    );

    console.log("Cloudinary Delete:", deleted);
  }

  await HomeService.deleteHeroSlide(req.params.slideId);

  return res.status(200).json(
    new ApiResponse(
      200,
      "Hero slide deleted successfully."
    )
  );
});

getAbout = asyncHandler(async (req, res) => {

const about = await HomeService.getAboutSection();

  return res.status(200).json(
    new ApiResponse(
      200,
      "About fetched successfully.",
      about
    )
  );
});

updateAbout = asyncHandler(async (req, res) => {

  let data = { ...req.body };

  if (data.features && typeof data.features === "string") {
    data.features = JSON.parse(data.features);
  }

  const currentAbout = await HomeService.getAboutSection();


  if (req.file) {

    const deleted = await cloudinary.uploader.destroy(
      currentAbout.image.publicId
    );

    const image = await uploadImage(
      req.file.path,
      "ngo/home/about"
    );

    data.image = {
      url: image.url,
      publicId: image.publicId,
      alt: data.imageAlt || "About Us",
    };
  }

  const about = await HomeService.updateAboutSection(data);

  return res.status(200).json(
    new ApiResponse(
      200,
      "Updated",
      about
    )
  );
});


/**
 * GET Services Section
 */
/**
 * GET Services Section
 */
getServicesSection = asyncHandler(async (req, res) => {
  const service = await HomeService.getServiceSection();

  return res.status(200).json(
    new ApiResponse(
      200,
      "Services fetched successfully.",
      service
    )
  );
});

/**
 * UPDATE Services Section
 */
updateServicesSection = asyncHandler(async (req, res) => {
  const data = {
    ...req.body,
  };

  const services = await HomeService.updateServiceSection(data);

  return res.status(200).json(
    new ApiResponse(
      200,
      "Services updated successfully.",
      services
    )
  );
});

// event section

getEventsSection = asyncHandler(async (req, res) => {
  const service = await HomeService.getEventsSection();

  return res.status(200).json(
    new ApiResponse(
      200,
      "Events fetched successfully.",
      service
    )
  );
});

/**
 * UPDATE Services Section
 */
updateEventsSection = asyncHandler(async (req, res) => {
  const data = {
    ...req.body,
  };

  const services = await HomeService.updateEventsSection(data);

  return res.status(200).json(
    new ApiResponse(
      200,
      "Events updated successfully.",
      services
    )
  );
});



// gallery section

getGallerySection = asyncHandler(async (req, res) => {
  const service = await HomeService.getGallerySection();

  return res.status(200).json(
    new ApiResponse(
      200,
      "Gallery fetched successfully.",
      service
    )
  );
});

updateGallerySection = asyncHandler(async (req, res) => {
  const data = {
    ...req.body,
  };

  const services = await HomeService.updateGallerySection(data);

  return res.status(200).json(
    new ApiResponse(
      200,
      "Gallery updated successfully.",
      services
    )
  );
});



/**
 * Get Why Choose Section
 */
getWhyChooseSection = asyncHandler(async (req, res) => {
    const whyChoose =
        await HomeService.getWhyChooseSection();

    return res.status(200).json(
        new ApiResponse(
            200,
            "Why Choose section fetched successfully.",
            whyChoose
        )
    );
});

/**
 * Update Why Choose Section
 */
updateWhyChooseSection = asyncHandler(async (req, res) => {
  const data = { ...req.body };

  const parseJsonField = (value, fieldName) => {
    if (typeof value !== "string") {
      return value;
    }

    try {
      return JSON.parse(value);
    } catch {
      throw new ApiError(
        400,
        `Invalid JSON format for ${fieldName}.`
      );
    }
  };

// Parse JSON fields
if (data.stats !== undefined) {
    data.stats = parseJsonField(data.stats, "stats");
}

if (data.features !== undefined) {
    data.features = parseJsonField(data.features, "features");

    console.log("Features from controller:");
    console.log(data.features);
}

if (data.button !== undefined) {
    data.button = String(data.button);
}

// Convert boolean
if (data.isActive !== undefined) {
    data.isActive =
        data.isActive === true ||
        data.isActive === "true";
}

  // Existing data
  const currentWhyChoose =
    await HomeService.getWhyChooseSection();

  // Upload image
  if (req.file) {
    const image = await uploadImage(
      req.file.path,
      "ngo/home/whychoose"
    );

    data.image = {
      url: image.url,
      publicId: image.publicId,
      alt:
        data.imageAlt ||
        currentWhyChoose?.image?.alt ||
        "",
    };
  }

  // Update section
  const whyChoose =
    await HomeService.updateWhyChooseSection(data);

  // Delete old image
  if (
    req.file &&
    currentWhyChoose?.image?.publicId &&
    currentWhyChoose.image.publicId !==
      whyChoose.image?.publicId
  ) {
    await cloudinary.uploader.destroy(
      currentWhyChoose.image.publicId
    );
  }

  return res.status(200).json(
    new ApiResponse(
      200,
      "Why Choose section updated successfully.",
      whyChoose
    )
  );
});


}

export default new HomeController();