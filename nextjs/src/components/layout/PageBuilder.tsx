import { PageBlock } from '@/types/directus-schema';
import BaseBlock from '@/components/blocks/BaseBlock';
import Container from '@/components/ui/container';
import PromoBar from '@/components/PromoBar';
import TopSellers from '@/components/TopSellers';

interface PageBuilderProps {
	sections: PageBlock[];
}

const PageBuilder = ({ sections }: PageBuilderProps) => {
	const validBlocks = sections.filter(
		(block): block is PageBlock & { collection: string; item: object } =>
			typeof block.collection === 'string' && !!block.item && typeof block.item === 'object',
	);

	return (
		<div>
			{validBlocks.map((block, i) => {
				const isFullWidth =
					block.collection === 'block_heroSlide' ||
					block.collection === 'blocks_featured_categories' ||
					block.collection === 'blocks_recipe_archive' ||
					block.collection === 'blocks_productCategory' ||
					block.collection === 'block_featured_reviews' ||
					block.collection === 'block_creator_section'
					;
				const sectionClass = isFullWidth ? '' : 'py-16';

				return (
					<div
						key={block.id}
						data-background={block.background}
						className={sectionClass}
					>
						<Container fluid={isFullWidth}>
							<BaseBlock
								block={{
									collection: block.collection,
									item: block.item,
									id: block.id,
								}}
							/>
						</Container>

						{/* 👇 Insert PromoBar + TopSellers right after first hero slide */}
						{isFullWidth && i === 0 && (
							<>
								<PromoBar />
								<TopSellers />
							</>
						)}
					</div>
				);
			})}
		</div>
	);
};

export default PageBuilder;
