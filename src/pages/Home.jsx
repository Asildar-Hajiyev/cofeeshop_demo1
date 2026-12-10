import { useDispatch, useSelector } from "react-redux";
import HomeAbout from "../components/Home/HomeAbout";
import HomeBaristaPick from "../components/Home/HomeBaristaPick";
import HomeCategoryProducts from "../components/Home/HomeCategoryProducts";
import HomeFeatures from "../components/Home/HomeFeatures";
import HomeHero from "../components/Home/HomeHero";
import HomeNews from "../components/Home/HomeNews";
import HomeVisit from "../components/Home/HomeVisit";
import PopularCarousel from "../components/PopularCarousel/PopularCarousel";
import Reveal from "../components/common/Reveal";
import {
  openProductDetails,
  selectIsMenuLoading,
  selectPopularProducts,
} from "../redux/slices/menuSlice";

function Home() {
  const dispatch = useDispatch();
  const popularProducts = useSelector(selectPopularProducts);
  const isLoading = useSelector(selectIsMenuLoading);

  return (
    <>
      <HomeHero />
      <HomeFeatures />
      <HomeAbout />

      <Reveal variant="up">
        <PopularCarousel
          products={popularProducts}
          isLoading={isLoading}
          onSelectProduct={(product) => dispatch(openProductDetails(product))}
        />
      </Reveal>

      <HomeCategoryProducts />
      <HomeBaristaPick />
      <HomeNews />
      <HomeVisit />
    </>
  );
}

export default Home;
