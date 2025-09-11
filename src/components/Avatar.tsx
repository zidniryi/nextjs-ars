import Image from "next/image";
import React from 'react';

interface AvatarProps {
	src?: string;
	alt?: string;
	name?: string;
	width: number;
	height: number;
	className?: string;
}

const Avatar = ({src, alt, name, width, height, className = ""}: AvatarProps) => {
	// Function to get initials from name or alt text
	const getInitials = (text: string): string => {
		if (!text) return "?";

		const words = text.trim().split(/\s+/);
		if (words.length === 1) {
			return words[0].charAt(0).toUpperCase();
		}

		// Get first letter of first two words (max 2 initials like Gmail)
		return words
			.slice(0, 2)
			.map(word => word.charAt(0).toUpperCase())
			.join('');
	};

	// Determine what text to use for initials
	const initialsText = name || alt || "User";
	const initials = getInitials(initialsText);

	// If no src provided or src is empty, show initials
	if (!src || src.trim() === "") {
		return (
			<div
				className={`flex items-center justify-center bg-gray-500 text-white font-medium ${className}`}
				style={{
					width: width,
					height: height,
					fontSize: Math.min(width, height) * 0.4
				}}
			>
				{initials}
			</div>
		);
	}

	// Show image if src is provided
	return (
		<Image
			src={src}
			alt={alt || name || "Avatar"}
			width={width}
			height={height}
			className={className}
		/>
	);
};

export default Avatar;