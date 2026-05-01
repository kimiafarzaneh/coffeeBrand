'use client';

import RichText from '@/components/blocks/RichText';
import Hero from '@/components/blocks/Hero';
import Gallery from '@/components/blocks/Gallery';
import Pricing from '@/components/blocks/Pricing';
import Posts from '@/components/blocks/Posts';
import Form from '@/components/blocks/Form';
import HeroSlide from '@/components/blocks/HeroSlide';
import FeaturedCategories from '@/components/blocks/FeaturedCategories';
import BlockProductCategory from '@/components/blocks/BlockProductCategory';
import RecipeArchive from '@/components/blocks/RecipeArchive';
import BlockFeaturedReviews from '@/components/blocks/BlockFeaturedReviews';
import BlockCreatorSection from '@/components/blocks/BlockCreatorSection';

interface BaseBlockProps {
	block: {
		collection: string;
		item: any;
		id: string;
	};
}

const BaseBlock = ({ block }: BaseBlockProps) => {
	const components: Record<string, React.ElementType> = {
		block_hero: Hero,
		block_heroSlide: HeroSlide, 
	    blocks_featured_categories: FeaturedCategories,
		blocks_productCategory: BlockProductCategory,
	   blocks_recipe_archive: RecipeArchive,
		block_richtext: RichText,
		block_featured_reviews: BlockFeaturedReviews,
		block_creator_section: BlockCreatorSection,
		block_gallery: Gallery,
		block_pricing: Pricing,
		block_posts: Posts,
		block_form: Form,
	};

	const Component = components[block.collection];

	if (!Component) {
		return null;
	}
	const itemId = block.item?.id;

	return <Component data={block.item} blockId={block.id} itemId={itemId} />;
};

export default BaseBlock;
