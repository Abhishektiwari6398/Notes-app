import { isValidObjectId } from "mongoose";
import { note } from "../models/notes.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";


export const createNotes = async (req, res) => {
    const { title, content, tags } = req.body;
    if (!title || !content) {
        throw new ApiError(400, "Title and content are required");
    };
    let tagsArr = [];
    if (tags) {
        if (Array.isArray(tags)) {
            tagsArr = tags.map(t => String(t).trim()).filter(Boolean);

        } else if (typeof tags === 'string') {
            tagsArr = tags.split(',').map(t => t.trim()).filter(Boolean);
        }
    }

    const payload = {
        title: title.trim(),
        content: String(content),
        tags: tagsArr,
    };
    if (req.user?._id) payload.user = req.user._id;

    const createNote = await note.create(payload);
    if (!createNote) {
        throw new ApiError(500, "Something went wrong while creating note");
    }

    const createdNote = await note.findById(createNote._id).select('-__v');
    if (!createdNote) {
        throw new ApiError(500, "Something went wrong while creating note");
    }
    return res.status(201)
        .json(new ApiResponse(200, createdNote, "Note created successfully"));

};

export const getNotesById = async (req, res) => {
    const FoundNote = await note.findById(req.params.id);
    if (!FoundNote) {
        throw new ApiError(404, "Note not found");
    }
    return res.status(200).json(new ApiResponse(200, note, "Note fetched successfully"));
};

// export const getNotes = async (req, res) => {
//     const {
//         page = 1,
//         limit = 10,
//         query,
//         sortBy = "createdAt",
//         sortType = "asc",
//         user,
//         tags,
//         dateFrom,
//         dateTo,
//     } = req.query

//     const pageNumber = parseInt(page, 10)
//     const limitNumber = parseInt(limit, 10);

//     // Sort direction: "asc" = 1 (A to Z), "desc" = -1 (Z to A)
//     const sortDirection = sortType === "asc" ? 1 : -1;


//     const filter = {};

//     if (query) {
//         filter.$or = [
//             { title: { $regex: query, $options: "i" } },
//             { content: { $regex: query, $options: "i" } }
//         ]
//     };

//     if (user) {
//         filter.user = user;
//     };

//     if (tags) {
//         const tagArray = tags.split(",").map(t => t.trim()).filter(Boolean);
//         if (tagArray.length > 0) {
//             filter.tags = { $all: tagArray };
//         }
//     };

//     if (dateFrom || dateTo) {
//         filter.createdAt = {};
//         if (dateFrom) {
//             filter.createdAt.$gte = new Date(dateFrom);
//         }
//         if (dateTo) {
//             filter.createdAt.$lte = new Date(dateTo);
//         }
//     };

//     try {
//         const notes = await note.find(filter)
//             .sort({ [sortBy]: sortDirection })
//             .skip((pageNumber - 1) * limitNumber)
//             .limit(limitNumber)
        

//         const totalNotes = await note.countDocuments(filter);

//         res.status(200)
//             .json(new ApiResponse(200), "Notes fetched Successfully", {
//                 success: true,
//                 data: notes,
//                 pagination: {
//                     totalNotes,
//                     totalPage:Math.ceil(totalPages / limitNumber),
//                     currentPage:pageNumber,
//                     limit: limitNumber,
//                     hasNextPage: pageNumber < Math.ceil(totalNotes / limitNumber),  // Agle page hai?
//                     hasPrevPage: pageNumber > 1,
//                 }
//             })
//     } catch (error) {
//         res.status(500).json({
//             success: false,
//             message: "Server Error: Notes fetch nahi ho sake",
//             error: error.message
//         });
//     };

// };
export const getNotes = async (req, res) => {
    const {
        page = 1,
        limit = 10,
        query,
        sortBy = "createdAt",
        sortType = "asc",
        user,
        tags,
        dateFrom,
        dateTo,
    } = req.query

    const pageNumber = parseInt(page, 10)
    const limitNumber = parseInt(limit, 10);

    // Sort direction: "asc" = 1 (A to Z), "desc" = -1 (Z to A)
    const sortDirection = sortType === "asc" ? 1 : -1;

    const filter = {};

    if (query) {
        filter.$or = [
            { title: { $regex: query, $options: "i" } },
            { content: { $regex: query, $options: "i" } }
        ]
    };

    //  User filter - logged in user ke notes dikhao
    if (req.user?._id) {
        filter.user = req.user._id;
    } else if (user) {
        filter.user = user;
    }

    if (tags) {
        const tagArray = tags.split(",").map(t => t.trim()).filter(Boolean);
        if (tagArray.length > 0) {
            filter.tags = { $all: tagArray };
        }
    };

    if (dateFrom || dateTo) {
        filter.createdAt = {};
        if (dateFrom) {
            filter.createdAt.$gte = new Date(dateFrom);
        }
        if (dateTo) {
            filter.createdAt.$lte = new Date(dateTo);
        }
    };

    try {
        const notes = await note.find(filter)
            .sort({ [sortBy]: sortDirection })
            .skip((pageNumber - 1) * limitNumber)
            .limit(limitNumber)
            .select('-__v');

        const totalNotes = await note.countDocuments(filter);

     
        const totalPages = Math.ceil(totalNotes / limitNumber);

        return res.status(200).json(
            new ApiResponse(200, {
                notes,
                pagination: {
                    totalNotes,
                    totalPages, 
                    currentPage: pageNumber,
                    limit: limitNumber,
                    hasNextPage: pageNumber < totalPages,
                    hasPrevPage: pageNumber > 1,
                }
            }, "Notes fetched successfully")
        );
    } catch (error) {
        throw new ApiError(500, error?.message || "Server Error: Notes fetch nahi ho sake");
    }
};

export const updateNotes = async (req, res) => {
    const { title, content, tags } = req.body;
    if (!title && !content && !tags) {
        throw new ApiError(400, "At least one field is required to update");
    };

    const existingNote = await note.findById(req.params.id);
    if (!existingNote) {
        throw new ApiError(404, "Note not found");
    };

    if (existingNote.user.toString() !== req.user?._id.toString()) {
        throw new ApiError(400, "Only owner can update the note");
    };
    const updateNotes = await note.findByIdAndUpdate(
        req.params.id,
        {
            $set: {
                title: title,
                content: content,
                tags: tags
            }
        }, { new: true },
    );
    if (!updateNotes) {
        throw new ApiError(400, "Title ,content and tags can not be updated");
    };
    return res.status(200)
        .json(new ApiResponse(200, updateNotes, "Note updated successfully"));
};

export const deleteNotes = async (req, res) => {
    const noteId = req.params.id
    if (!isValidObjectId(noteId)) {
        throw new ApiError(400, "Invalid notes id")
    };

    const existingNotes = await note.findById(noteId);
    if (!existingNotes) {
        throw new ApiError(404, "Note not found");
    };
    if (existingNotes.user.toString() !== req.user?._id.toString()) {
        throw new ApiError(400, "Only owner can delete the note");
    };
    const deleteNotes = await note.findByIdAndDelete(noteId);
    if (!deleteNotes) {
        throw new ApiError(500, "Something went wrong while deleting note");
    };
    return res.status(200)
        .json(new ApiResponse(200, deleteNotes, "Notes deleted successfully"))

}

