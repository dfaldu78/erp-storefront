import { Button, Heading } from "@medusajs/ui"

const Hero = () => {
  return (
    <div className="h-[75vh] w-full border-b border-ui-border-base relative bg-gradient-to-r from-green-500 to-blue-600">
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center px-4 sm:px-8 md:px-16 gap-6">
        <Heading
          level="h1"
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight"
        >
          Welcome to My Store
        </Heading>
        <Heading
          level="h2"
          className="text-xl sm:text-2xl md:text-3xl font-light text-white opacity-90"
        >
          Your one-stop shop for amazing products
        </Heading>

        <div className="flex justify-center gap-6 mt-8">
          <Button
            className="bg-white text-green-600 hover:bg-green-100 px-6 py-3 rounded-lg transition duration-200"
            // onClick={() => window.location.href = "/shop"}
          >
            Shop Now
          </Button>
          <Button
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-600 px-6 py-3 rounded-lg transition duration-200"
            // onClick={() => window.location.href = "/about"}
          >
            Learn More
          </Button>
        </div>
      </div>

      {/* Optional Background Image */}
      <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: 'url(/path-to-your-background-image.jpg)' }} />
    </div>
  )
}

export default Hero
