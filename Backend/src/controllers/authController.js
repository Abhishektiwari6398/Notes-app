import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { User } from "../models/user.model.js";
import { deleteOnCloudinary, uploadOnCloudinary } from "../utils/FileUpload.js";

export const generateAccessAndRefreshTokens = async (userId) => {
    try {
        const user = await User.findById(userId);
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        user.refreshToken = refreshToken;
        await user.save({ validateBeforeSave: false });
        return { accessToken, refreshToken };
    } catch (error) {
        throw new ApiError(500, error?.message || "Something went wrong while generating tokens");
    };
};

export const registerUser = async (req, res) => {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
        throw new ApiError(400, "All fields are required");
    };
    const existedUser = await User.findOne({ email });
    if (existedUser) {
        throw new ApiError(409, "User already exists with this email");
    };
    const avatarLocalPath = req.files?.avatar[0]?.path;

    if (!avatarLocalPath) {
        throw new ApiError(400, "Avatar file is required")
    };

    const avatar = await uploadOnCloudinary(avatarLocalPath);

    if (!avatar) {
        throw new ApiError(400, "Avatar file is required")
    }
    const user = await User.create({
        fullName,
        email,
        avatar: avatar.url,
        password
    });

    const createdUser = await User.findById(user._id).select('-password -refreshToken');
    if (!createdUser) {
        throw new ApiError(500, "Something went wrong while creating user");

    }
    return res.status(201).json(new ApiResponse(200, createdUser, "User registered successfully"));
}

// export const LoginUser = async (req, res) => {
//     const { email, password } = req.body;
//     if (!email) {
//         throw new ApiError(400, "email is required!")
//     }
//     const user = await User.findOne({ email });
//     if (!user) {
//         throw new ApiError(404, "User does not exists");
//     };

//     const isPasswordValid = await user.isPasswordCorrect(password);
//     if (!isPasswordValid) {
//         throw new ApiError(401, "Invalid user credentials")
//     };

//     const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(user._id);

//     const loginUser = await User.findById(user._id).select('-password -refreshToken')

//     const options = {
//         httpOnly: true,  // JS से access नहीं कर सकते, सुरक्षा के लिए
//         secure: process.env.NODE_ENV === 'Production',  // केवल HTTPS पर भेजा जाएगा (production में true करना जरूरी)
//         sameSite: "strict", // CSRF से बचाव
//     };

//     return res
//         .status(200)
//         .cookie("accessToken", accessToken, options)
//         .cookie("refreshToken", refreshToken, options)
//         .json(
//             new ApiResponse(200, {
//                 user: loginUser,
//                 accessToken,
//                 refreshToken
//             }, "User logged In Successfully")
//         );

// };

export const LoginUser = async (req, res) => {
    const { email, password } = req.body;
    if (!email) {
        throw new ApiError(400, "email is required!")
    }
    const user = await User.findOne({ email });
    if (!user) {
        throw new ApiError(404, "User does not exists");
    };

    const isPasswordValid = await user.isPasswordCorrect(password);
    if (!isPasswordValid) {
        throw new ApiError(401, "Invalid user credentials")
    };

    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(user._id);

    const loginUser = await User.findById(user._id).select('-password -refreshToken')

    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: "strict",
    };

    return res
        .status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(
            new ApiResponse(200, {  // ✅ Yaha data object pass karo
                user: loginUser,
                accessToken,
                refreshToken
            }, "User logged In Successfully")
        );
};

export const LogoutUser = async (req, res) => {
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $unset: {
                refreshToken: 1,
            }
        },
        {
            new: true,
        }
    );
    const options = {
        httpOnly: true,
        secure: true
    };
    return res
        .status(200)
        .clearCookie('accessToken', options)
        .clearCookie('refreshToken', options)
        .json(new ApiResponse(200), {}, "User logout successfully")
};

export const refreshAccessToken = async (req, res) => {
    const incomingRefreshToken = req.cookie?.refreshToken || req.body?.refreshToken

    if (!incomingRefreshToken) {
        throw new ApiError(401, "Unauthorized token")
    };
    try {
        const decodedToken = JsonWebTokenError.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET);
        const user = await User.findById(decodedToken?._id);
        if (!user) {
            throw new ApiError(401, "Invalid refresh token")
        };
        if (incomingRefreshToken !== user?.refreshToken) {
            throw new ApiError(401, "Refresh token is expired or used")
        };
        const options = {
            httpOnly: true,
            secure: true,
        };
        const { accessToken, newRefreshToken } = await generateAccessAndRefreshTokens(user._id);

        return res
            .status(200)
            .cookie("accessToken", accessToken, options)
            .cookie("refreshToken", newRefreshToken, options)
            .json(new ApiResponse(200, {
                accessToken,
                refreshToken: newRefreshToken
            },
                "Access token is refreshed"
            )
            );
    } catch (error) {
        throw new ApiError(401, error?.message || "Invalid refresh token");
    }
};

export const changeCurrentPassword = async (req, res) => {
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.user?._id);
    if (!user) {
        throw new ApiError(404, "User not found");
    }
    const isPasswordCorrect = await user.isPasswordCorrect(oldPassword);

    if (!isPasswordCorrect) {
        throw new ApiError(400, "Invalid old password");
    };
    user.password = newPassword;
    await user.save({ validateBeforeSave: false });
    return res.status(200)
        .json(new ApiResponse(200, {}, "Password changed successfully"))
};

export const getCurrentUser = async (req, res) => {
    return res.status(200)
        .json(new ApiResponse(200, req.user, "User fetched Successfully"))
};

export const updateAccountDetails = async (req, res) => {
    const { fullName, email } = req.body;
    if (!fullName || !email) {
        throw new ApiError(400, "All fields are required")
    };
    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                fullName, email: email
            }
        }, { new: true }
    ).select("-password");

    return res.status(200)
        .json(new ApiResponse(200, user, "Account details updated successfully"));
};

export const updateUserAvatar = async (req, res) => {
    const avatarLocalPath = req.file?.path;

    if (!avatarLocalPath) {
        throw new ApiError(400, "Avatar file is missing")
    }
    const avatar = await uploadOnCloudinary(avatarLocalPath);
    if (!avatar.url) {
        throw new ApiError(400, "Error uploading avatar file");
    };
    const user = await User.findById(req.user._id).select("avatar");
    const avatarToDelete = user.avatar.public_id;

    const updatedUser = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                avatar: avatar.secure_url,
            }
        }, { new: true },
    ).select("-password");
    if (avatarToDelete && updatedUser.avatar.public_id) {
        await deleteOnCloudinary(avatarToDelete);
    };
    return res.status(200).json(new ApiResponse(200, updatedUser, "Avatar updated successfully"));

};