import { faHeadphones } from "@fortawesome/free-regular-svg-icons";
import { faCloudArrowDown, faShieldHalved, faUsers } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


const Statics = () => {
    return (
        <section class="text-gray-600 body-font">
  <div class="container px-5 py-24 mx-auto">
    <div class="flex flex-col text-center w-full mb-20">
      <h1 class="sm:text-3xl text-2xl font-medium title-font mb-4 text-gray-900">Connect with us</h1>
      <p class="lg:w-2/3 mx-auto leading-relaxed text-base">Habitat for Humanity’s global advocacy campaign Home Equals seeks policy changes at all levels to increase access to adequate housing in informal settlements.Youth supporters of Habitat Young Leaders Build share what motivates them to take meaningful action..</p>
    </div>
    <div class="flex flex-wrap -m-4 text-center">
      <div class="p-4 md:w-1/4 sm:w-1/2 w-full">
        <div class="border-2 border-gray-200 px-4 py-6 rounded-lg">
          <FontAwesomeIcon icon={faCloudArrowDown} class="text-indigo-500 w-12 h-12 mb-3 inline-block" />
          <h2 class="title-font font-medium text-3xl text-gray-900">77K</h2>
          <p class="leading-relaxed">Downloads</p>
        </div>
      </div>
      <div class="p-4 md:w-1/4 sm:w-1/2 w-full">
        <div class="border-2 border-gray-200 px-4 py-6 rounded-lg">
          <FontAwesomeIcon icon={faUsers} class="text-indigo-500 w-12 h-12 mb-3 inline-block" />
          <h2 class="title-font font-medium text-3xl text-gray-900">1.3K</h2>
          <p class="leading-relaxed">Users</p>
        </div>
      </div>
      <div class="p-4 md:w-1/4 sm:w-1/2 w-full">
        <div class="border-2 border-gray-200 px-4 py-6 rounded-lg">
          <FontAwesomeIcon icon={faHeadphones} class="text-indigo-500 w-12 h-12 mb-3 inline-block" />
          <h2 class="title-font font-medium text-3xl text-gray-900">104</h2>
          <p class="leading-relaxed">Files</p>
        </div>
      </div>
      <div class="p-4 md:w-1/4 sm:w-1/2 w-full">
        <div class="border-2 border-gray-200 px-4 py-6 rounded-lg">
          <FontAwesomeIcon icon={faShieldHalved} class="text-indigo-500 w-12 h-12 mb-3 inline-block" />
          <h2 class="title-font font-medium text-3xl text-gray-900">46</h2>
          <p class="leading-relaxed">Places</p>
        </div>
      </div>
    </div>
  </div>
</section>
    );
};

export default Statics;