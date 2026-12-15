# W12 Computer graphics. Lecture slides and prof Test 2 notes.

M("w12", "geometry",
  "3D graphics programs let objects be created on which scale?",
  ["X, Y, and Z: width, height, and depth", "X and Y only", "Red, green, and blue only", "Frame by frame only"],
  "X, Y, and Z: width, height, and depth",
  "3D graphics represents virtual scenes with width, height, and depth.",
  "2D graphics manipulates images in two dimensions.",
  "Computer graphics lecture, slide 3",
  "As 3D entities, objects can be rotated, viewed from all angles, and scaled.")

M("w12", "geometry",
  "What does 2D graphics deal with?",
  ["Manipulating two-dimensional images", "Producing images of 3D virtual scenes", "Network delivery", "Sound effects"],
  "Manipulating two-dimensional images",
  "2D graphics manipulates images in two dimensions. 3D graphics produces images of three-dimensional virtual scenes.",
  "The two terms are not interchangeable.",
  "Computer graphics lecture, slide 3",
  "A game can still use 3D models even if the screen is flat. Rendering makes the 2D image.")

M("w12", "geometry",
  "What is a vertex?",
  ["A point in space with its own 3D position and usually more information", "A flat face between points", "One frame of an animation", "A 2D image wrapped on a surface"],
  "A point in space with its own 3D position and usually more information",
  "A vertex has a position in 3D space.",
  "Position, colour, normal, and texture are the attributes the lecture lists for a vertex.",
  "Computer graphics lecture, slide 5",
  "A cube has 8 vertices and 6 faces.")

M("w12", "geometry",
  "In RGBA, what does the A (alpha) channel store?",
  ["Transparency", "The angle of a joint", "Animation speed", "Ambient light"],
  "Transparency",
  "RGBA is red, green, blue, and alpha for transparency.",
  "The lecture says those values range from 0.0 to 1.0.",
  "Computer graphics lecture, slide 5",
  "A normal is not alpha. A normal describes direction.")

M("w12", "geometry",
  "What does a normal describe?",
  ["The direction a surface faces", "The x, y, and z location", "Transparency", "A 2D image on a surface"],
  "The direction a surface faces",
  "Position is location. Colour is RGBA. A normal is direction. A texture is a 2D image.",
  "The lecture also says a normal describes the direction the vertex is facing.",
  "Prof study notes, W12 p.11",
  "Do not answer “location” for a normal question.")

M("w12", "geometry",
  "According to the lecture, what is material?",
  ["A texture, which uses a colour or an image", "The vertices and faces by themselves", "The pixels on the screen", "The normal only"],
  "A texture, which uses a colour or an image",
  "Geometry is built from vertices and faces. Material is a texture, using a colour or an image.",
  "A polygonal mesh describes shape. A texture map can represent the surface.",
  "Computer graphics lecture, slide 6",
  "Rendering later determines pixel colours from the scene, including light and surface.")

M("w12", "pipeline",
  "Which step turns a virtual 3D scene into a 2D image by deciding pixel colours?",
  ["Rendering", "Modeling", "Displaying", "Storyboarding"],
  "Rendering",
  "Rendering projects the scene onto a flat image and determines pixel colours.",
  "Modeling constructs the digital scene. Displaying presents the result or stores the images.",
  "Prof study notes, W12 p.11",
  "A storyboard is an animation plan, not the render.",
  "pipeline", "model-render")

M("w12", "pipeline",
  "Viewing images in real time in a video game belongs to which step?",
  ["Displaying", "Modeling", "Kinematics", "Rasterization alone"],
  "Displaying",
  "Displaying presents the result for viewing or stores the generated images.",
  "The lecture says real-time viewing, such as video games, or transfer to permanent storage, such as motion pictures.",
  "Computer graphics lecture, slide 7",
  "Rendering has already produced the image that displaying presents.")

M("w12", "geometry",
  "In modeling, how is an object’s shape represented?",
  ["By a polygonal mesh", "By a single pixel", "By a storyboard", "By a sound file"],
  "By a polygonal mesh",
  "A polygonal mesh connects vertices into faces.",
  "Shape can come from mathematical equations or procedural models. A texture map can represent the surface.",
  "Computer graphics lecture, slides 9 to 11",
  "A cube’s mesh has 8 vertices and 6 faces.")

M("w12", "light",
  "When light rays bounce off a surface, this is called:",
  ["Reflection", "Refraction", "Rasterization", "In-betweening"],
  "Reflection",
  "Reflection sends light back from a surface. Refraction lets light pass into or through a surface.",
  "Smooth surfaces can produce specular reflection. Diffuse reflection scatters light.",
  "Prof study notes, W12 p.12",
  "Emission is light the object itself gives off. That is not reflection.",
  "", "reflection-refraction")

M("w12", "pipeline",
  "What is true about the GPU?",
  ["It allows fast graphics computations and can also be programmed for non-graphics calculations", "It only stores files", "It cannot be programmed", "It replaces the need for a model"],
  "It allows fast graphics computations and can also be programmed for non-graphics calculations",
  "A GPU accelerates graphics calculations and can also perform non-graphics calculations.",
  "The graphics card is attached to the computer’s bus.",
  "Computer graphics lecture, slide 17",
  "The GPU is not the storyboard and not the scheduler from the operating-system week.")

M("w12", "light",
  "What are textures?",
  ["2D images used in 3D space to make objects look more realistic", "The order of the pipeline stages", "Sound effects", "The laws of physics"],
  "2D images used in 3D space to make objects look more realistic",
  "A texture is a 2D image used to decorate a surface.",
  "Textures are applied during fragment processing, and can be wrapped or filtered.",
  "Computer graphics lecture, slide 18",
  "Geometry is the mesh. The texture contributes to surface appearance.")

M("w12", "pipeline",
  "In which pipeline stage are textures applied?",
  ["Fragment processing", "Vertex processing", "Output merging", "Modeling"],
  "Fragment processing",
  "Fragment processing prepares appearance, including texture use.",
  "Vertex processing works on vertices. Rasterization produces fragments. Output merging produces the final screen result.",
  "Prof study notes, W12 p.11",
  "The lecture says textures are applied during fragment processing.",
  "pipeline")

M("w12", "animation",
  "Which approach applies the laws of physics to determine an object’s position?",
  ["Dynamics", "Kinematics", "Texture filtering", "In-betweening"],
  "Dynamics",
  "Dynamics uses physical laws. Kinematics uses joints and appendages.",
  "A dropped ball is the dynamics example. A character’s arm pose is the kinematics example.",
  "Prof study notes, W12 p.12",
  "In-betweening fills frames. It is not the physics model.",
  "motion", "dynamics-kinematics")

M("w12", "animation",
  "Avars and motion capture are associated with:",
  ["Kinematics", "Dynamics", "Refraction", "Rasterization"],
  "Kinematics",
  "The lecture lists avars and motion capture under kinematics.",
  "Kinematics applies characteristics of joints and appendages. Dynamics applies laws of physics.",
  "Computer graphics lecture, slide 21",
  "The professor’s review asks you to distinguish physics-based motion from joints and appendages.",
  "", "dynamics-kinematics")

M("w12", "geometry",
  "In the WebGL convention in the source, which way does the y axis point?",
  ["Up", "Down", "Into the screen", "Out of the screen"],
  "Up",
  "x points right, y points up, and z points out of the screen.",
  "That is the right-hand coordinate system named on the lecture slide.",
  "Prof study notes, W12 p.11",
  "z out of the screen is toward the viewer, not up.")

M("w12", "geometry",
  "Where does the z axis point in that WebGL convention?",
  ["Out of the screen", "Up", "Down", "To the left"],
  "Out of the screen",
  "z points out of the screen. y points up. x points right.",
  "Do not swap y and z.",
  "Computer graphics lecture, slide 4",
  "WebGL is a JavaScript API for interactive 2D and 3D graphics in a compatible browser, without plug-ins.")

M("w12", "geometry",
  "How many vertices and faces does a cube have in the lecture?",
  ["8 vertices and 6 faces", "6 vertices and 8 faces", "4 vertices and 4 faces", "12 vertices and 1 face"],
  "8 vertices and 6 faces",
  "A cube has 8 vertices and 6 faces.",
  "Each face in that example is constructed out of 4 vertices. Connecting the points creates the edges.",
  "Computer graphics lecture, slide 6",
  "A face is a plane between vertices.")

M("w12", "geometry",
  "What does a polygonal mesh do?",
  ["Connects vertices into faces", "Stores only the final pixel colours", "Plans the animation", "Chooses TCP or UDP"],
  "Connects vertices into faces",
  "A polygonal mesh connects vertices into faces. A vertex has a position.",
  "Geometry describes shape. Colour or a texture contributes to appearance.",
  "Prof study notes, W12 p.11",
  "A mountain or a sphere in the lecture is still a mesh of this kind.")

M("w12", "light",
  "What is refraction?",
  ["Light passing into or through a surface", "Light bouncing back from a surface", "Constant light everywhere", "Light emitted by the object"],
  "Light passing into or through a surface",
  "Refraction lets light pass into or through a surface. Reflection sends light back.",
  "Ambient light is constant lighting in the scene. Emissive light is emitted by the object.",
  "Prof study notes, W12 p.12",
  "Specular reflection is the highlight from a smooth surface. Diffuse reflection scatters.",
  "", "reflection-refraction")

M("w12", "animation",
  "Which approach determines the pose of a character’s arm using joints and appendages?",
  ["Kinematics", "Dynamics", "Output merging", "Ambient lighting"],
  "Kinematics",
  "Kinematics uses joints and appendages. Dynamics uses physical laws.",
  "The arm’s pose is kinematics. A ball the character drops is dynamics.",
  "Prof study notes, W12 p.12",
  "The source associates kinematics with animation variables and motion capture.",
  "motion", "dynamics-kinematics")

M("w12", "pipeline",
  "What does rasterization produce?",
  ["Fragments from the primitives", "The storyboard", "Vertices from pixels", "The final image with no other stage"],
  "Fragments from the primitives",
  "Rasterization produces fragments from the primitives.",
  "A fragment is described on the lecture slide as a 3D projection of a pixel. A pixel is a point on the 2D screen grid.",
  "Prof study notes, W12 p.11",
  "Fragment processing comes after rasterization and prepares appearance.",
  "pipeline")

M("w12", "pipeline",
  "Which pipeline stage produces the final screen result?",
  ["Output merging", "Vertex processing", "Modeling", "Rasterization"],
  "Output merging",
  "Output merging produces the final screen result.",
  "The order is vertex processing, rasterization, fragment processing, then output merging.",
  "Prof study notes, W12 p.11",
  "Pixels occupy a 2D grid on the screen.",
  "pipeline")

M("w12", "animation",
  "A character drops a ball. Which approach uses physical laws to find the ball’s position?",
  ["Dynamics", "Kinematics", "Texture filtering", "Rasterization"],
  "Dynamics",
  "Dynamics determines how an object falls by using physical laws.",
  "Kinematics would determine a pose from joints and appendages, such as the arm that released the ball.",
  "Prof study notes, W12 p.12",
  "Name the ball as dynamics and the arm pose as kinematics.",
  "motion", "dynamics-kinematics")

M("w12", "animation",
  "What is a storyboard?",
  ["The overall sequence plan, a series of sketches summarizing the animation", "The final collection of every rendered frame", "One key frame", "A physics equation"],
  "The overall sequence plan, a series of sketches summarizing the animation",
  "A storyboard summarizes the whole animation. It is not the finished set of rendered frames.",
  "A frame is one image. A key frame captures an important specified moment. In-betweening fills the gaps.",
  "Prof study notes, W12 p.12",
  "Plan the storyboard before you fill the gaps.")

M("w12", "animation",
  "What is in-betweening?",
  ["Producing the frames between key frames", "Sketching the whole storyboard", "Choosing only the key frames", "Applying physics to a falling object"],
  "Producing the frames between key frames",
  "In-betweening creates the frames between the key moments.",
  "Key frames are the specified moments. The storyboard is the overall plan.",
  "Prof study notes, W12 p.12",
  "If the animator sets a start pose and an end pose and then fills the frames between them, those poses are key frames and the fill is in-betweening.",
  "animation")

M("w12", "light",
  "In the Phong model on the lecture slide, diffuse light is described as:",
  ["A distant directional light, like the sun", "A point of light, like a bulb", "Constant light on everything", "Light the object emits"],
  "A distant directional light, like the sun",
  "Read the Phong list carefully: diffuse, specular, ambient, and emissive are four types on that slide.",
  "On that slide, specular is a point of light like a bulb, ambient is constant light on the whole scene, and emissive is light the object emits.",
  "Computer graphics lecture, slide 19",
  "Diffuse reflection, elsewhere, means scattered reflected light. Do not mix that sentence with the Phong “like the sun” sentence.")

M("w12", "light",
  "In the Phong model on the lecture slide, specular light is described as:",
  ["A point of light, like a bulb or a flashlight", "A distant directional light, like the sun", "Constant light applied to everything", "A 2D texture"],
  "A point of light, like a bulb or a flashlight",
  "The slide’s Phong specular type is a point of light.",
  "The professor’s notes also use specular reflection for the highlight from a smooth surface. That is the reflection wording, not this Phong bullet.",
  "Computer graphics lecture, slide 19",
  "If the question says “smooth surface,” answer with specular reflection, not “light bulb.”")

M("w12", "light",
  "What is ambient light in the professor’s notes?",
  ["Constant lighting applied throughout the scene", "Light emitted directly by the object", "Scattered reflected light", "A repeated texture"],
  "Constant lighting applied throughout the scene",
  "Ambient light is constant through the scene. Emissive light is emitted by the object.",
  "Those two are easy to swap. The object’s own glow is emissive.",
  "Prof study notes, W12 p.12",
  "Texture wrapping repeats an image. That is not a light type.",
  "", "ambient-emissive")

M("w12", "light",
  "What is emissive light?",
  ["Light emitted directly by the object", "Constant light applied throughout the scene", "Light that only bounces off a smooth surface", "A minified texture"],
  "Light emitted directly by the object",
  "Emissive light comes from the object. Ambient light is the constant scene light.",
  "Reflection and refraction describe light meeting a surface, not light the object emits.",
  "Prof study notes, W12 p.12",
  "The Phong slide uses the same emissive wording: light emitted directly by the object.",
  "", "ambient-emissive")

M("w12", "light",
  "What does texture wrapping do?",
  ["Repeats a 2D image around the object", "Minifies or magnifies when the texture resolution differs from the display", "Produces key frames", "Merges fragments into pixels"],
  "Repeats a 2D image around the object",
  "Wrapping repeats the image. Filtering handles a difference in resolution.",
  "Filtering is minification or magnification.",
  "Prof study notes, W12 p.11",
  "Both happen around fragment processing, but they are different operations.",
  "", "wrap-filter")

M("w12", "light",
  "What does texture filtering do?",
  ["Handles minification or magnification when the texture resolution differs from the displayed size", "Repeats the image around the object", "Builds the polygonal mesh", "Writes the storyboard"],
  "Handles minification or magnification when the texture resolution differs from the displayed size",
  "Filtering handles a resolution difference. Wrapping repeats the image.",
  "The lecture says the texture is minified or magnified when its resolution differs from the displayed fragment.",
  "Computer graphics lecture, slide 18",
  "Do not answer “repeat” for a filtering question.",
  "", "wrap-filter")

M("w12", "geometry",
  "What is WebGL, in the lecture?",
  ["A JavaScript API for interactive 2D and 3D graphics in a compatible browser, without plug-ins", "A package manager", "A game-design document", "A kind of key frame"],
  "A JavaScript API for interactive 2D and 3D graphics in a compatible browser, without plug-ins",
  "WebGL is the API named for the coordinate system in this lecture.",
  "It uses the right-hand system: x right, y up, z out of the screen.",
  "Computer graphics lecture, slide 4",
  "It is not a modeling file format and not a storyboard.")

M("w12", "pipeline",
  "What is a pixel, in the lecture’s pipeline definitions?",
  ["A point on the screen arranged in the 2D grid", "An input primitive", "A 3D projection of a pixel", "A key frame"],
  "A point on the screen arranged in the 2D grid",
  "A pixel is a point on the 2D screen grid.",
  "A primitive is an input to the pipeline. A fragment is described as a 3D projection of a pixel.",
  "Computer graphics lecture, slide 16",
  "Output merging is what produces the final screen result.")

M("w12", "pipeline",
  "What is a fragment, in the lecture’s definition?",
  ["A 3D projection of a pixel", "A point already on the 2D screen grid", "The storyboard", "The GPU itself"],
  "A 3D projection of a pixel",
  "The lecture defines a fragment as a 3D projection of a pixel.",
  "Rasterization produces fragments from primitives. Fragment processing then prepares their appearance.",
  "Computer graphics lecture, slide 16",
  "Pixels are the screen points after the pipeline’s later stage.")

M("w12", "animation",
  "An animator sets a character’s start pose and end pose, then fills the frames between them. What are the two names?",
  ["The poses are key frames; filling the gaps is in-betweening", "The poses are the storyboard; filling the gaps is dynamics", "The poses are fragments; filling the gaps is filtering", "The poses are pixels; filling the gaps is refraction"],
  "The poses are key frames; filling the gaps is in-betweening",
  "Key frames capture specified moments. In-betweening produces the frames between them.",
  "The storyboard is the overall plan, made before those frames are filled.",
  "Prof study notes, W12 p.12",
  "If the character also drops a ball, the ball’s fall is dynamics.")

M("w12", "light",
  "Smooth surfaces can produce which kind of reflection?",
  ["Specular reflection", "Diffuse reflection only", "Refraction", "Emissive light"],
  "Specular reflection",
  "Specular reflection is the reflection from a smooth surface. Diffuse reflection scatters light.",
  "Refraction is light passing into or through a surface, not a bounce.",
  "Prof study notes, W12 p.12",
  "The bright highlight on the lecture’s reflected-light pictures is the specular idea.",
  "", "specular-diffuse")

O("w12", "pipeline",
  "Put the four rendering pipeline stages in order.",
  ["Vertex processing", "Rasterization", "Fragment processing", "Output merging"],
  "Vertices are processed before they become fragments, appearance is prepared before the final merge, and the screen result is last.",
  "Vertex processing works on vertices. Rasterization produces fragments. Fragment processing prepares appearance, including texture. Output merging produces the screen result.",
  "Prof study notes, W12 p.11",
  "The progression of data is vertices, primitives, fragments, processed fragments, and pixels.",
  "pipeline")

O("w12", "animation",
  "Put the animation planning steps in order.",
  ["Sketch a storyboard summarizing the whole animation",
   "Set key frames at selected times",
   "Produce the in-between frames",
   "View the resulting sequence of frames as animation"],
  "The overall plan comes first. Key moments are set before the gaps are filled. Viewing the sequence is last.",
  "A storyboard is not the final collection of rendered frames.",
  "Prof study notes, W12 p.12",
  "A mechanical arm placing a parcel still uses this plan. The arm’s joint positions are kinematics, which is a different question.",
  "animation")

O("w12", "pipeline",
  "Put these in the order they appear as the pipeline progresses.",
  ["Vertices", "Primitives", "Processed fragments", "Pixels"],
  "The source progression is vertices, primitives, fragments, processed fragments, and pixels.",
  "This four-item list skips the fragment step that sits between primitives and processed fragments. Vertex processing leads to primitives. Fragment processing leads to processed fragments. Output merging leads to pixels.",
  "Prof study notes, W12 p.11",
  "Textures are used while fragments are processed, before the pixels are final.")

O("w12", "pipeline",
  "Put modeling, rendering, and display in the order the lecture uses, with the pixel decision in its place.",
  ["Modeling constructs the digital scene",
   "Rendering projects that scene and determines pixel colours",
   "The result is a 2D image of the 3D scene",
   "Displaying presents it for viewing or stores the images"],
  "You cannot render a scene that has not been modeled, and displaying presents the rendered result.",
  "Rendering is the conversion from the virtual 3D scene to the 2D image.",
  "Prof study notes, W12 p.11",
  "Real-time viewing in a game is displaying. Motion-picture storage is also displaying.",
  "", "model-render")

O("w12", "light",
  "Put the texture decisions in the order a fragment is prepared.",
  ["The mesh has already supplied the surface",
   "Fragment processing prepares appearance",
   "Texture wrapping can repeat the image on that surface",
   "Texture filtering can minify or magnify when resolutions differ"],
  "Wrapping and filtering adjust a texture while appearance is prepared. They are not a substitute for the mesh.",
  "The lecture applies textures during fragment processing.",
  "Computer graphics lecture, slide 18",
  "Wrapping repeats. Filtering resizes. They can both be needed.",
  "", "wrap-filter")

O("w12", "animation",
  "An arm places a parcel, then the parcel is released. Put the ideas in the order you would explain them.",
  ["A storyboard summarizes the whole action",
   "Key frames fix the arm’s important poses",
   "In-betweening fills the frames between those poses",
   "Dynamics, not the key-frame fill, uses physics if you must find where a dropped parcel falls"],
  "Planning frames is separate from the physical law that moves a falling object.",
  "Kinematics would be the joint-and-appendage method for the arm’s pose. Dynamics is the physics for the fall.",
  "Prof study notes, W12 p.12",
  "Do not call the in-between frames a physics simulation.")

O("w12", "geometry",
  "Put the cube facts in the order the lecture builds them.",
  ["A vertex is a point with a 3D position",
   "A face is a plane between vertices",
   "The cube uses 8 vertices and 6 faces",
   "The mesh is the shape; a texture is the material"],
  "Points come before faces, the cube counts those parts, and material is separate from the mesh.",
  "Each of those 6 faces is built from 4 vertices in the lecture’s example.",
  "Computer graphics lecture, slides 5 and 6",
  "RGBA colour on a vertex is not the same thing as the mesh.")

O("w12", "pipeline",
  "Put one primitive’s trip through the four stages in order.",
  ["Vertex processing works on the model’s vertices",
   "Rasterization produces fragments from the primitives",
   "Fragment processing prepares appearance, including texture",
   "Output merging produces the final screen result"],
  "Each stage consumes the previous stage’s result.",
  "This is the same four-stage order as the study notes.",
  "Prof study notes, W12 p.11",
  "The GPU can accelerate this work and can also do non-graphics calculations.")

P("w12", "animation",
  "Match each motion or texture term to its meaning.",
  [["Dynamics", "Position from the laws of physics"],
   ["Kinematics", "Position from joints and appendages"],
   ["Texture wrapping", "Repeat a 2D image around an object"],
   ["Texture filtering", "Handle minification or magnification of the texture"]],
  "Motion method and texture method are different pairs. Do not cross them.",
  "A dropped ball is dynamics. An arm pose is kinematics. Wrapping repeats. Filtering resizes.",
  "Prof study notes, W12 pp.11–12",
  "Avars and motion capture sit with kinematics on the lecture slide.",
  "motion", "dynamics-kinematics")

P("w12", "pipeline",
  "Match each stage to what the lecture diagram associates with it.",
  [["Vertex processing", "Primitives"],
   ["Rasterization", "Fragments"],
   ["Fragment processing", "Processed fragments"],
   ["Output merging", "Pixels on the 2D screen"]],
  "Follow the arrows: vertices to primitives, then fragments, then processed fragments, then pixels.",
  "Textures are applied in fragment processing.",
  "Computer graphics lecture, slide 16",
  "A pixel is a point on the 2D grid.",
  "pipeline")

P("w12", "light",
  "Match each light term from the professor’s notes to its meaning.",
  [["Ambient light", "Constant lighting applied throughout the scene"],
   ["Emissive light", "Light emitted directly by the object"],
   ["Specular reflection", "Reflection from a smooth surface"],
   ["Diffuse reflection", "Reflected light that is scattered"]],
  "Ambient is the scene. Emissive is the object. Specular is smooth. Diffuse is scattered.",
  "Refraction is light passing through, and it is not one of these four.",
  "Prof study notes, W12 p.12",
  "The Phong slide uses a different list for “diffuse” and “specular” as light types. Read which list the question names.",
  "", "specular-diffuse")

P("w12", "pipeline",
  "Match modeling, rendering, displaying, and the GPU to their meanings.",
  [["Modeling", "Constructs the digital scene"],
   ["Rendering", "Projects the scene onto a flat image and sets pixel colours"],
   ["Displaying", "Presents the result or stores the images"],
   ["GPU", "Accelerates graphics calculations and can do non-graphics work"]],
  "Build the scene, make the image, present or store it. The GPU speeds the graphics work.",
  "Rendering is the step that turns the 3D scene into a 2D image.",
  "Prof study notes, W12 p.11",
  "Real-time game viewing is displaying.",
  "", "model-render")

P("w12", "geometry",
  "Match each vertex attribute to its description.",
  [["Position", "Where it is in 3D space, as x, y, and z"],
   ["Colour", "An RGBA value"],
   ["Normal", "The direction the vertex is facing"],
   ["Texture", "A 2D image used to decorate the surface"]],
  "Location, colour, direction, and the decorative image are four different attributes.",
  "Alpha inside RGBA is transparency. Values on the lecture slide range from 0.0 to 1.0.",
  "Computer graphics lecture, slide 5",
  "The mesh is made by connecting vertices into faces.")

P("w12", "animation",
  "Match each animation term to its meaning.",
  [["Storyboard", "Sketches that summarize the whole animation"],
   ["Frame", "One image in the sequence"],
   ["Key frame", "A frame at a specified important moment"],
   ["In-betweening", "Producing the frames that fill the gaps"]],
  "The plan, one image, a chosen moment, and the fill are different.",
  "The storyboard is not the final collection of all rendered frames.",
  "Prof study notes, W12 p.12",
  "Viewing the finished sequence comes after the in-between frames exist.",
  "animation")

P("w12", "light",
  "Match each Phong lighting type on the lecture slide to its example.",
  [["Diffuse", "A distant directional light, like the sun"],
   ["Specular", "A point of light, like a bulb or a flashlight"],
   ["Ambient", "Constant light applied to everything in the scene"],
   ["Emissive", "Light emitted directly by the object"]],
  "Use the Phong slide’s examples, not the reflection-wording pair.",
  "Specular reflection in the professor’s notes means a smooth-surface highlight. This match uses the Phong type list.",
  "Computer graphics lecture, slide 19",
  "Ambient and emissive are still “scene” versus “the object.”",
  "", "ambient-emissive")

P("w12", "pipeline",
  "Match each pipeline word to the lecture’s definition.",
  [["Primitive", "An input to the pipeline"],
   ["Fragment", "A 3D projection of a pixel"],
   ["Pixel", "A point on the screen in the 2D grid"],
   ["Graphics card", "Attached to the computer’s bus, with a GPU that speeds graphics work"]],
  "Primitive, fragment, and pixel are three different pipeline words.",
  "The GPU can also be programmed for non-graphics calculations.",
  "Computer graphics lecture, slides 16 and 17",
  "Rasterization is the stage that produces fragments.")

card("w12", "2D vs 3D", "2D manipulates two-dimensional images. 3D represents scenes with width, height, and depth.", "Prof study notes, W12 p.11")
card("w12", "Cube", "8 vertices and 6 faces. A vertex is a point. A face is a plane between vertices.", "Computer graphics lecture, slide 6")
card("w12", "Vertex attributes", "Position (x, y, z). Colour (RGBA, alpha is transparency, 0.0 to 1.0). Normal (direction). Texture (a 2D image).", "Computer graphics lecture, slide 5")
card("w12", "WebGL axes", "x right, y up, z out of the screen.", "Prof study notes, W12 p.11")
card("w12", "Model, render, display", "Modeling builds the scene. Rendering makes the 2D image and pixel colours. Displaying shows it or stores it.", "Prof study notes, W12 p.11")
card("w12", "Pipeline", "1 Vertex processing. 2 Rasterization. 3 Fragment processing. 4 Output merging.", "Prof study notes, W12 p.11")
card("w12", "Data progression", "Vertices, primitives, fragments, processed fragments, pixels.", "Prof study notes, W12 p.11")
card("w12", "Textures", "Applied in fragment processing. Wrapping repeats the image. Filtering minifies or magnifies.", "Computer graphics lecture, slide 18")
card("w12", "Reflection vs refraction", "Reflection bounces. Specular is smooth. Diffuse scatters. Refraction passes into or through the surface.", "Prof study notes, W12 p.12")
card("w12", "Ambient vs emissive", "Ambient: constant light in the scene. Emissive: light the object emits.", "Prof study notes, W12 p.12")
card("w12", "Phong four", "Diffuse: distant light like the sun. Specular: a point like a bulb. Ambient: constant. Emissive: from the object.", "Computer graphics lecture, slide 19")
card("w12", "Animation steps", "Storyboard, key frames, in-between frames, view the sequence.", "Prof study notes, W12 p.12")
card("w12", "Dynamics vs kinematics", "Dynamics: physics, such as a falling ball. Kinematics: joints and appendages, such as an arm. Avars and motion capture go with kinematics.", "Prof study notes, W12 p.12")
card("w12", "GPU", "Speeds graphics calculations and can do non-graphics work. The graphics card attaches to the bus.", "Computer graphics lecture, slide 17")

sheet("w12", "W12 Computer graphics", [
  {"h": "Geometry", "rows": [
    ["2D", "Manipulate two-dimensional images"],
    ["3D", "Width, height, and depth"],
    ["Vertex", "A point: position, colour, normal, texture"],
    ["RGBA", "Red, green, blue, and alpha for transparency, from 0.0 to 1.0"],
    ["Normal", "Direction the surface or vertex faces"],
    ["Cube", "8 vertices, 6 faces"],
    ["Mesh", "Vertices connected into faces"],
    ["WebGL", "x right, y up, z out of the screen"]
  ]},
  {"h": "Three image steps", "ol": [
    "Modeling constructs the scene",
    "Rendering projects it and sets pixel colours — a 3D scene becomes a 2D image",
    "Displaying shows it in real time or stores it"
  ]},
  {"h": "Pipeline, in order", "ol": [
    "Vertex processing",
    "Rasterization produces fragments",
    "Fragment processing, including texture",
    "Output merging produces pixels"
  ]},
  {"h": "Also memorize", "p": "Vertices → primitives → fragments → processed fragments → pixels. A primitive is an input. A fragment is a 3D projection of a pixel. A pixel is a point on the 2D grid."},
  {"h": "Light words", "rows": [
    ["Reflection", "Light bounces off"],
    ["Specular reflection", "Smooth surface"],
    ["Diffuse reflection", "Scattered"],
    ["Refraction", "Light passes into or through"],
    ["Ambient", "Constant light in the scene"],
    ["Emissive", "Light the object emits"],
    ["Phong diffuse", "Distant light, like the sun"],
    ["Phong specular", "A point of light, like a bulb"]
  ]},
  {"h": "Texture and motion", "rows": [
    ["Wrapping", "Repeat the 2D image"],
    ["Filtering", "Minify or magnify"],
    ["Storyboard", "Sketches of the whole animation"],
    ["Key frame", "A specified moment"],
    ["In-betweening", "Frames that fill the gaps"],
    ["Dynamics", "Physics, such as a falling ball"],
    ["Kinematics", "Joints and appendages; avars and motion capture"]
  ]}
])
