document.addEventListener("DOMContentLoaded", () => {
  const products = [
    // ================= ყავის ნაზავები =================
    {
      name: "სისაური ბლენდი",
      nameEn: "Sisauri Blend",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      categoryLabelEn: "Coffee Blend",
      tag: "ნაზი & მსუბუქი",
      tagEn: "Smooth & Mild",
      price: "7.00 ₾ / 100 გრ",
      priceEn: "7.00 ₾ / 100 g",
      description:
        "ერთ-ერთი ყველაზე მოთხოვნადი და მომხმარებლების მუდმივი ფავორიტი ყავა. ხასიათდება ნაზი, მსუბუქი გემოებით. დღის ნებისმიერ მონაკვეთში შესაძლებელია მისი თავისუფლად მირთმევა. ბრაზილიური და ველური ინდონეზიური (კანეფორას) მარცვლების იდეალური ნაზავი; ძალიან გემრიელია როგორც თურქული, ასევე სხვა ტიპის მომზადების წესებისთვის.",
      descriptionEn:
        "One of our most requested coffees and a constant customer favorite. Characterized by smooth, light flavors, it can be enjoyed at any time of day. An ideal blend of Brazilian and wild Indonesian (Canephora) beans; delicious for both Turkish-style and other brewing methods.",
    },
    {
      name: "ექსტრა ბლენდი",
      nameEn: "Extra Blend",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      categoryLabelEn: "Coffee Blend",
      tag: "მაღალი კოფეინი",
      tagEn: "High Caffeine",
      price: "7.50 ₾ / 100 გრ",
      priceEn: "7.50 ₾ / 100 g",
      description:
        "ძალიან არომატული ყავა მკვეთრი, ინტენსიური გემოებით. მაღალი კოფეინის მოყვარულთათვის ერთ-ერთი საუკეთესო არჩევანია. ბრაზილიური, კოლუმბიური და ველური ინდონეზიური (კანეფორას) მარცვლების საუცხოო ნაზავი — კანეფორა მატებს კოფეინის მაღალ დონეს, ხოლო კოლუმბიური მარცვალი სიმსუყით და ქაფიანობით ამდიდრებს.",
      descriptionEn:
        "A very aromatic coffee with bold, intense flavors. One of the best choices for high-caffeine lovers. A superb blend of Brazilian, Colombian, and wild Indonesian (Canephora) beans—Canephora adds high caffeine, while Colombian beans enrich it with fullness and crema.",
    },
    {
      name: "თურქული ნაზავი",
      nameEn: "Turkish Blend",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      categoryLabelEn: "Coffee Blend",
      tag: "საშუალო სიძლიერე",
      tagEn: "Medium Strength",
      price: "8.50 ₾ / 100 გრ",
      priceEn: "8.50 ₾ / 100 g",
      description:
        "აღმოსავლური სტილის მოდუღებისათვის ერთ-ერთი საუკეთესოა. კოლუმბიური და ბრაზილიური ყავების ნაერთი აბალანსებს ერთმანეთს — საშუალო სიძლიერის, არომატული, ქაფიანი და კლასიკური ყავა.",
      descriptionEn:
        "One of the best choices for Eastern-style brewing. A balanced combination of Colombian and Brazilian coffees—medium strength, aromatic, foamy, and classic.",
    },
    {
      name: "საფირმო ბლენდი სისაური",
      nameEn: "Sisauri Signature Blend",
      type: "coffee",
      category: "blend",
      categoryLabel: "საფირმო ნაზავი",
      categoryLabelEn: "Signature Blend",
      tag: "გამორჩეული",
      tagEn: "Distinctive",
      price: "10.00 ₾ / 100 გრ",
      priceEn: "10.00 ₾ / 100 g",
      description:
        "ჩვენი საფირმო და გამორჩეული ნაზავი, რომელიც აერთიანებს კლასიკური და არაკლასიკური გემოს მქონე მარცვლებს. საუცხოო არომატის მქონე ნაზავს მომხმარებლები სწორედ მაშინ ირჩევენ, როდესაც რაიმე ახლის, განსხვავებულისა და გამორჩეულის დაგემოვნება სურთ.",
      descriptionEn:
        "Our signature, distinctive blend combining both classic and unconventional bean profiles. Customers choose this wonderfully aromatic blend when they want to taste something new, different, and memorable.",
    },
    {
      name: "მოკა იავა",
      nameEn: "Mocha Java",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      categoryLabelEn: "Coffee Blend",
      tag: "ეგზოტიკური",
      tagEn: "Exotic",
      price: "13.50 ₾ / 100 გრ",
      priceEn: "13.50 ₾ / 100 g",
      description:
        "ეთიოპიისა და იავას (ოქროს მარცვლების) ნაზავი — პირველი ყავების ნაზავი, რაც შექმნილა. ეგზოტიკური, საოცარი არომატების ყავაა და გურმანების მუდმივი ფავორიტი.",
      descriptionEn:
        "A blend of Ethiopian and Java (golden beans)—the very first coffee blend ever created. Exotic, wonderfully aromatic, and a perennial favorite among gourmets.",
    },
    {
      name: "იტალიური ბლენდი",
      nameEn: "Italian Blend",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      categoryLabelEn: "Coffee Blend",
      tag: "მაღალი ინტენსივობა",
      tagEn: "High Intensity",
      price: "11.00 ₾ / 100 გრ",
      priceEn: "11.00 ₾ / 100 g",
      description:
        "იტალიური სტილის კლასიკური, სქელი ტანის, არომატული ყავა. გამოირჩევა ინტენსიური, მკვეთრი და კომპლექსური გემოებით. ხშირად იყენებენ სხვადასხვა ალტერნატიული მომზადების წესებისთვის.",
      descriptionEn:
        "A classic Italian-style, full-bodied, aromatic coffee. Stands out with intense, bold, and complex flavors. Frequently used for various alternative brewing methods.",
    },
    {
      name: "ფრანგული ბლენდი",
      nameEn: "French Blend",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      categoryLabelEn: "Coffee Blend",
      tag: "მსუბუქი & ნაზი",
      tagEn: "Light & Delicate",
      price: "11.00 ₾ / 100 გრ",
      priceEn: "11.00 ₾ / 100 g",
      description:
        "დახვეწილი ქალბატონების სახელითაა ცნობილი. მსუბუქი, ნაზი და დაბალანსებული არომატების ნაზავია. ძალიან უხდება სხვადასხვა ყავების დანამატები (მაგ: გვატემალა, ელ პუმა, იავა, არომატულები). საშუალო ინტენსივობა.",
      descriptionEn:
        "Known for its refined character. A blend of light, delicate, and balanced aromas. Pairs wonderfully with additions such as Guatemala, El Puma, Java, or flavored coffees. Medium intensity.",
    },
    {
      name: "ამერიკული ბლენდი",
      nameEn: "American Blend",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      categoryLabelEn: "Coffee Blend",
      tag: "დაბალანსებული",
      tagEn: "Balanced",
      price: "9.00 ₾ / 100 გრ",
      priceEn: "9.00 ₾ / 100 g",
      description:
        "არომატული, გემრიელი, ნაზად მისართმევი ყავა საშუალოზე მაღალი კოფეინით, თუმცა არაა შემაწუხებელი და საკმაოდ დაბალანსებულია. ცენტრალური ამერიკის ყავების ნაზავია; უხდება კოლუმბიის, ტარაზუს და ნიკარაგუას დანამატები.",
      descriptionEn:
        "Aromatic, delicious, and smooth with slightly above-medium caffeine, yet never harsh and very well balanced. A Central American blend that pairs well with Colombia, Tarrazú, and Nicaragua.",
    },
    {
      name: "გურმეტი",
      nameEn: "Gourmet",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      categoryLabelEn: "Coffee Blend",
      tag: "ესპრესო & აპარატი",
      tagEn: "Espresso & Machine",
      price: "11.00 ₾ / 100 გრ",
      priceEn: "11.00 ₾ / 100 g",
      description:
        "არომატული, ინტენსიური და სქელი ტანის ყავა. ცენტრალური ამერიკის და ინდონეზიური ყავების იდეალური ნაზავი. ხშირად „გამოსაფხიზლებელ“ ყავადაც მოიხსენიებენ. ერთ-ერთი საუკეთესოა აპარატის ყავებისთვის და ასევე საოცარია თურქული წესით მომზადებულ ყავაში.",
      descriptionEn:
        "Aromatic, intense, and full-bodied. An ideal blend of Central American and Indonesian coffees, often called the 'wake-up' coffee. One of the best for espresso machines and equally amazing brewed Turkish-style.",
    },
    {
      name: "ესპრესო ნაზავი",
      nameEn: "Espresso Blend",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      categoryLabelEn: "Coffee Blend",
      tag: "ძალიან ინტენსიური",
      tagEn: "Very Intense",
      price: "10.00 ₾ / 100 გრ",
      priceEn: "10.00 ₾ / 100 g",
      description:
        "სისაურის ქსელში ერთ-ერთი ყველაზე ძლიერი და ინტენსიური, სქელი ტანის ყავა. მაღალი კოფეინის მოყვარული მომხმარებლების ფავორიტია. იყენებენ როგორც აპარატის ყავად (მოკა, ესპრესო, ფილტრი), ასევე თურქული წესით.",
      descriptionEn:
        "One of the strongest, most intense, full-bodied coffees in the Sisauri lineup. A favorite among high-caffeine lovers. Great for moka pot, espresso, filter machines, and Turkish-style brewing.",
    },
    {
      name: "კლასიკური ნაზავი",
      nameEn: "Classic Blend",
      type: "coffee",
      category: "blend",
      categoryLabel: "ყავის ნაზავი",
      categoryLabelEn: "Coffee Blend",
      tag: "კლასიკური",
      tagEn: "Classic",
      price: "9.50 ₾ / 100 გრ",
      priceEn: "9.50 ₾ / 100 g",
      description:
        "დაბალანსებული, მსუბუქი არომატებისა და სქელი კრემას მქონე ყავა. ცენტრალური ამერიკის ყავების ნაზავია. ძალიან უხდება არომატული ყავების დანამატი. საშუალო ინტენსივობა.",
      descriptionEn:
        "A balanced coffee with light aromas and thick crema. Made from Central American beans. Pairs nicely with flavored coffee additions. Medium intensity.",
    },

    // ================= მონო-ყავები (ქვეყნები) =================
    {
      name: "ბრაზილია",
      nameEn: "Brazil",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "დაბალი კოფეინი",
      tagEn: "Low Caffeine",
      price: "8.00 ₾ / 100 გრ",
      priceEn: "8.00 ₾ / 100 g",
      description:
        "მსუბუქად მისართმევი, რბილი ყავა. ჩვენს ასორტიმენტში ყველაზე ნაკლები კოფეინი ახასიათებს. „უნივერსალურ ყავად“ ითვლება — ნებისმიერ ყავას ანიჭებს მეტ არომატს და უფრო გემრიელს ხდის.",
      descriptionEn:
        "An easy-drinking, smooth coffee with the lowest caffeine content in our assortment. Considered a 'universal coffee'—it adds richer aroma and makes any blend tastier.",
    },
    {
      name: "კოლუმბია",
      nameEn: "Colombia",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "მოტკბო & ქაფიანი",
      tagEn: "Sweet & Foamy",
      price: "9.00 ₾ / 100 გრ",
      priceEn: "9.00 ₾ / 100 g",
      description:
        "კლასიკური ყავების მოყვარულთათვის ერთ-ერთი საუკეთესო არჩევანი. ძალიან არომატული, კარგი ქაფიანობით და ოდნავი სიმსუყით. მირთმევისას ტოვებს მოტკბო გემოებს. უშაქროდ მისართმევად იდეალურია.",
      descriptionEn:
        "One of the best picks for classic coffee lovers. Very aromatic, with good crema and slight richness. Leaves pleasantly sweet notes and is ideal enjoyed without sugar.",
    },
    {
      name: "ელ პუმა (კოსტა-რიკა)",
      nameEn: "El Puma (Costa Rica)",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "სქელი ტანი",
      tagEn: "Full Body",
      price: "11.00 ₾ / 100 გრ",
      priceEn: "11.00 ₾ / 100 g",
      description:
        "ცნობილია ცინცხალი გემოებით და სასიამოვნო არომატით. ახასიათებს სქელი ტანი. კლასიკური ყავის იდეალური არჩევანია.",
      descriptionEn:
        "Known for bright flavors and a pleasant aroma with a full body. An ideal choice for classic coffee lovers.",
    },
    {
      name: "ტარაზუ (კოსტა-რიკა)",
      nameEn: "Tarrazú (Costa Rica)",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "დაბალანსებული",
      tagEn: "Balanced",
      price: "10.00 ₾ / 100 გრ",
      priceEn: "10.00 ₾ / 100 g",
      description:
        "ტარაზუ ცინცხალი გემოებით, საშუალო ტანითა და დაბალანსებული ხასიათით გამოირჩევა (ხშირად გამოიყენება გურმეტებში).",
      descriptionEn:
        "Tarrazú stands out for its crisp flavors, medium body, and balanced character (frequently used in gourmet blends).",
    },
    {
      name: "ელ სალვადორი",
      nameEn: "El Salvador",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "ესპრესოსთვის",
      tagEn: "For Espresso",
      price: "9.50 ₾ / 100 გრ",
      priceEn: "9.50 ₾ / 100 g",
      description:
        "ელ სალვადორს საშუალო ტანი, ნაზი არომატი და დაბალანსებული მჟავიანობა ახასიათებს, გამორჩეულად უხდება ესპრესოს.",
      descriptionEn:
        "El Salvador offers a medium body, delicate aroma, and balanced acidity—exceptionally well-suited for espresso.",
    },
    {
      name: "ნიკარაგუა",
      nameEn: "Nicaragua",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "ციტრუსოვანი",
      tagEn: "Citrusy",
      price: "9.50 ₾ / 100 გრ",
      priceEn: "9.50 ₾ / 100 g",
      description:
        "ცენტრალური ამერიკიდან გამორჩეული მისი სინაზით და სიმსუბუქით. ახასიათებს საშუალო ტანი, ციტრუსოვანი სიმჟავე და დაბალანსებული გემო.",
      descriptionEn:
        "A Central American stand-out known for its gentleness and lightness. Features medium body, citrus acidity, and a balanced taste.",
    },
    {
      name: "გვატემალა",
      nameEn: "Guatemala",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "შავი შოკოლადი",
      tagEn: "Dark Chocolate",
      price: "11.00 ₾ / 100 გრ",
      priceEn: "11.00 ₾ / 100 g",
      description:
        "მომხმარებლების ერთ-ერთი ფავორიტი. სქელი ტანი, საოცარი არომატი, სასიამოვნო მცირედი მჟავიანობა. მირთმევისას მარტივია შავი შოკოლადის ნოტების შეგრძნება.",
      descriptionEn:
        "One of our customers' favorites. Full body, wonderful aroma, and a pleasant mild acidity with unmistakable notes of dark chocolate.",
    },
    {
      name: "პაპუა ახალი გვინეა",
      nameEn: "Papua New Guinea",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "შოკოლადი & თხილი",
      tagEn: "Chocolate & Nuts",
      price: "10.00 ₾ / 100 გრ",
      priceEn: "10.00 ₾ / 100 g",
      description:
        "ხშირად სუმატრას და იავას მსგავსი არომატები ახასიათებს. ზოგადად, დაბალანსებული და ნოყიერი ყავაა, შოკოლადის და თხილოვანი ნოტების თანხლებით.",
      descriptionEn:
        "Often features aromas reminiscent of Sumatra and Java. A balanced, rich coffee accompanied by chocolate and nutty notes.",
    },
    {
      name: "ბალი",
      nameEn: "Bali",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "სპეც-რეზერვი",
      tagEn: "Special Reserve",
      price: "11.00 ₾ / 100 გრ",
      priceEn: "11.00 ₾ / 100 g",
      description:
        "ბალი ჩვენი სპეც-რეზერვის ყავას წარმოადგენს. ახასიათებს მდიდრული, ეგზოტიკური გემოები და სქელი ტანი. სხვა ინდონეზიურ ყავებთან შედარებით, მეტად კომპლექსურია.",
      descriptionEn:
        "Bali represents our special-reserve coffee. Features rich, exotic flavors and a full body—more complex compared to other Indonesian coffees.",
    },
    {
      name: "სუმატრა",
      nameEn: "Sumatra",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "მუქი & სქელი ტანი",
      tagEn: "Dark & Full Body",
      price: "12.00 ₾ / 100 გრ",
      priceEn: "12.00 ₾ / 100 g",
      description:
        "ტენიანი ჰავა სუმატრას განსაკუთრებულ არომატებს სძენს. გამოირჩევა საკმაოდ მუქი, სქელი ტანით, მცირედი მჟავიანობით და ეგზოტიკური გემოებით.",
      descriptionEn:
        "The humid climate gives Sumatra unique aromas. It stands out with a dark, full body, low acidity, and exotic flavor notes.",
    },
    {
      name: "იავა",
      nameEn: "Java",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "ოქროს მარცვალი",
      tagEn: "Golden Bean",
      price: "13.00 ₾ / 100 გრ",
      priceEn: "13.00 ₾ / 100 g",
      description:
        "ყავების დედოფალი, ოქროს მარცვალი. არომატული, სქელი ტანის და ნაზად მისართმევი. გამოირჩევა მაღალი კოფეინით, მცირედი მჟავიანობით და თხილოვანი ნოტებით.",
      descriptionEn:
        "The queen of coffees, the golden bean. Aromatic, full-bodied, and smooth to drink. High caffeine, mild acidity, and nutty notes.",
    },
    {
      name: "უგანდა ბუგისუ",
      nameEn: "Uganda Bugisu",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "ნაზი გემო",
      tagEn: "Mild Taste",
      price: "9.00 ₾ / 100 გრ",
      priceEn: "9.00 ₾ / 100 g",
      description:
        "ახასიათებს ნაზი გემო, მსუბუქი მჟავიანობა და გამორჩეული არომატი. სხვა აფრიკული ყავებისგან განსხვავებით ნაკლებად კომპლექსურია და შედარებით კლასიკური გემოები აქვს.",
      descriptionEn:
        "Mild flavor, light acidity, and a distinctive aroma. Less complex than other African coffees, offering a relatively classic profile.",
    },
    {
      name: "ტანზანია",
      nameEn: "Tanzania",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "იშვიათი მარცვალი",
      tagEn: "Rare Peaberry",
      price: "11.00 ₾ / 100 გრ",
      priceEn: "11.00 ₾ / 100 g",
      description:
        "კილიმანჯაროს მთებიდან დაკრეფილი იშვიათი პიიბერის მარცვალი ხილოვანი და მდიდრული გემოებით. პიიბერი მუტაციური მარცვალია — ორი ნაყოფის ნაცვლად მხოლოდ ერთი გვხვდება.",
      descriptionEn:
        "Rare peaberry beans harvested from the slopes of Kilimanjaro with fruity, rich flavors. A peaberry is a natural single-seed cherry mutation.",
    },
    {
      name: "ეთიოპია (ირგაჩეფი)",
      nameEn: "Ethiopia (Yirgacheffe)",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "ოქროს მარცვალი",
      tagEn: "Golden Bean",
      price: "16.00 ₾ / 100 გრ",
      priceEn: "16.00 ₾ / 100 g",
      description:
        "ყავის სამშობლო, ოქროს მარცვალი. ძლიერი არომატით, მჟავიანობით, მდიდრული გემოებითა და მაღალი კოფეინით — მთელი დღის ენერგიას ანიჭებს.",
      descriptionEn:
        "The birthplace of coffee, the golden bean. Strong aroma, lively acidity, rich flavors, and high caffeine to energize your whole day.",
    },
    {
      name: "კენია",
      nameEn: "Kenya",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "ოქროს მარცვალი",
      tagEn: "Golden Bean",
      price: "16.00 ₾ / 100 გრ",
      priceEn: "16.00 ₾ / 100 g",
      description:
        "ოქროს მარცვალი. გამოარჩევს საოცარი არომატი, სქელი ტანი და მცირედი მჟავიანობა (ვულკანური ნიადაგის გამო). მომხმარებლებს სამუდამოდ ამახსოვრებს თავს.",
      descriptionEn:
        "A golden bean with an incredible aroma, full body, and slight acidity due to volcanic soil—leaving a lasting impression on every cup.",
    },
    {
      name: "მარაგოჯაიპი",
      nameEn: "Maragogype",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "მსხვილი მარცვალი",
      tagEn: "Giant Bean",
      price: "13.50 ₾ / 100 გრ",
      priceEn: "13.50 ₾ / 100 g",
      description:
        "გამორჩეულად მსხვილი მარცვლებით ცნობილი მონო-ყავა მდიდარი და სურნელოვანი არომატით.",
      descriptionEn:
        "A single-origin coffee famous for its remarkably large beans and rich, fragrant aroma.",
    },
    {
      name: "ბერძნული",
      nameEn: "Greek Coffee",
      type: "coffee",
      category: "origin",
      categoryLabel: "მონო-ყავა",
      categoryLabelEn: "Single-Origin",
      tag: "ღია მოხალვა",
      tagEn: "Light Roast",
      price: "7.00 ₾ / 100 გრ",
      priceEn: "7.00 ₾ / 100 g",
      description:
        "კლასიკური ბერძნული გემოების ყავა, მიიღება ბრაზილია სანტოსის ღია დამუშავებით. ღია ქაფი და მსუბუქად მისართმევი ხასიათი.",
      descriptionEn:
        "Classic Greek-style coffee crafted from lightly roasted Brazil Santos beans. Light crema and an easy-drinking character.",
    },

    // ================= არომატული და უკოფეინო =================
    {
      name: "უკოფეინო (100% არაბიკა)",
      nameEn: "Decaf (100% Arabica)",
      type: "coffee",
      category: "flavored-coffee",
      categoryLabel: "უკოფეინო ყავა",
      categoryLabelEn: "Decaf Coffee",
      tag: "0% კოფეინი",
      tagEn: "0% Caffeine",
      price: "12.00 ₾ / 100 გრ",
      priceEn: "12.00 ₾ / 100 g",
      description:
        "სრულიად უკოფეინო, 100% არაბიკის მარცვალი, რომელსაც ბუნებრივად აქვს გამოცლილი კოფეინი (უმეტესად ნიკარაგუას მარცვლები). ძალიან გემრიელი და სასიამოვნოდ მისართმევია.",
      descriptionEn:
        "Completely caffeine-free 100% Arabica beans, naturally decaffeinated (mostly Nicaraguan origin). Very tasty and pleasant to drink.",
    },
    {
      name: "შავი შოკოლადი",
      nameEn: "Dark Chocolate",
      type: "coffee",
      category: "flavored-coffee",
      categoryLabel: "არომატული ყავა",
      categoryLabelEn: "Flavored Coffee",
      tag: "ბრაზილია სანტოსი",
      tagEn: "Brazil Santos",
      price: "13.50 ₾ / 100 გრ",
      priceEn: "13.50 ₾ / 100 g",
      description:
        "შავი შოკოლადის არომატზე დამუშავებული ბრაზილია სანტოსის ყავა, მსუბუქად და სასიამოვნოდ მისართმევი.",
      descriptionEn:
        "Brazil Santos coffee infused with dark chocolate aroma—light and pleasant to enjoy.",
    },
    {
      name: "კარამელი",
      nameEn: "Caramel",
      type: "coffee",
      category: "flavored-coffee",
      categoryLabel: "არომატული ყავა",
      categoryLabelEn: "Flavored Coffee",
      tag: "ბრაზილია სანტოსი",
      tagEn: "Brazil Santos",
      price: "13.50 ₾ / 100 გრ",
      priceEn: "13.50 ₾ / 100 g",
      description:
        "ტკბილი კარამელის არომატზე დამუშავებული ბრაზილია სანტოსის ყავა, მსუბუქად და სასიამოვნოდ მისართმევი.",
      descriptionEn:
        "Brazil Santos coffee infused with sweet caramel aroma—light and pleasant to enjoy.",
    },
    {
      name: "ირლანდიური ნაღები",
      nameEn: "Irish Cream",
      type: "coffee",
      category: "flavored-coffee",
      categoryLabel: "არომატული ყავა",
      categoryLabelEn: "Flavored Coffee",
      tag: "ბრაზილია სანტოსი",
      tagEn: "Brazil Santos",
      price: "13.50 ₾ / 100 გრ",
      priceEn: "13.50 ₾ / 100 g",
      description:
        "ირლანდიური ნაღების არომატზე დამუშავებული ბრაზილია სანტოსის ყავა, მსუბუქად და სასიამოვნოდ მისართმევი.",
      descriptionEn:
        "Brazil Santos coffee infused with Irish cream aroma—light and pleasant to enjoy.",
    },
    {
      name: "ვანილი",
      nameEn: "Vanilla",
      type: "coffee",
      category: "flavored-coffee",
      categoryLabel: "არომატული ყავა",
      categoryLabelEn: "Flavored Coffee",
      tag: "ბრაზილია სანტოსი",
      tagEn: "Brazil Santos",
      price: "13.50 ₾ / 100 გრ",
      priceEn: "13.50 ₾ / 100 g",
      description:
        "ფრანგული ვანილის არომატზე დამუშავებული ბრაზილია სანტოსის ყავა, მსუბუქად და სასიამოვნოდ მისართმევი.",
      descriptionEn:
        "Brazil Santos coffee infused with French vanilla aroma—light and pleasant to enjoy.",
    },
    {
      name: "ტყის თხილი",
      nameEn: "Hazelnut",
      type: "coffee",
      category: "flavored-coffee",
      categoryLabel: "არომატული ყავა",
      categoryLabelEn: "Flavored Coffee",
      tag: "ბრაზილია სანტოსი",
      tagEn: "Brazil Santos",
      price: "13.50 ₾ / 100 გრ",
      priceEn: "13.50 ₾ / 100 g",
      description:
        "ტყის თხილის არომატზე დამუშავებული ბრაზილია სანტოსის ყავა, მსუბუქად და სასიამოვნოდ მისართმევი.",
      descriptionEn:
        "Brazil Santos coffee infused with hazelnut aroma—light and pleasant to enjoy.",
    },
    {
      name: "ფორთოხალი",
      nameEn: "Orange",
      type: "coffee",
      category: "flavored-coffee",
      categoryLabel: "არომატული ყავა",
      categoryLabelEn: "Flavored Coffee",
      tag: "ბრაზილია სანტოსი",
      tagEn: "Brazil Santos",
      price: "13.50 ₾ / 100 გრ",
      priceEn: "13.50 ₾ / 100 g",
      description:
        "ფორთოხლის არომატზე დამუშავებული ბრაზილია სანტოსის ყავა, მსუბუქად და სასიამოვნოდ მისართმევი.",
      descriptionEn:
        "Brazil Santos coffee infused with orange aroma—light and pleasant to enjoy.",
    },

    // ================= შავი ჩაი =================
    {
      name: "ცეილონი",
      nameEn: "Ceylon",
      type: "tea",
      category: "black-tea",
      categoryLabel: "შავი ჩაი",
      categoryLabelEn: "Black Tea",
      tag: "კლასიკური",
      tagEn: "Classic",
      price: "7.00 ₾ / 50 გრ",
      priceEn: "7.00 ₾ / 50 g",
      description:
        "შრი ლანკა — ყველაზე პოპულარული შავი ჩაი, საშუალო ინტენსივობის.",
      descriptionEn:
        "Sri Lanka — the most popular black tea, with medium intensity.",
    },
    {
      name: "ინგლისური ბლენდი",
      nameEn: "English Blend",
      type: "tea",
      category: "black-tea",
      categoryLabel: "შავი ჩაი",
      categoryLabelEn: "Black Tea",
      tag: "დაბალანსებული",
      tagEn: "Balanced",
      price: "8.50 ₾ / 50 გრ",
      priceEn: "8.50 ₾ / 50 g",
      description:
        "ცეილონის, ასამის და დარჯელინგის ნაზავი — დაბალანსებული გემოების ჩაი.",
      descriptionEn:
        "A blend of Ceylon, Assam, and Darjeeling — a tea with balanced flavors.",
    },
    {
      name: "რუანდა",
      nameEn: "Rwanda",
      type: "tea",
      category: "black-tea",
      categoryLabel: "შავი ჩაი",
      categoryLabelEn: "Black Tea",
      tag: "აფრიკა",
      tagEn: "Africa",
      price: "8.50 ₾ / 50 გრ",
      priceEn: "8.50 ₾ / 50 g",
      description: "აფრიკა — ინტენსიური გემოს ჩაი რუანდას 11 მამულიდან.",
      descriptionEn:
        "Africa — an intensely flavored tea from 11 estates in Rwanda.",
    },
    {
      name: "შავი ჩაი ბროწეულით",
      nameEn: "Black Tea with Pomegranate",
      type: "tea",
      category: "black-tea",
      categoryLabel: "შავი ჩაი",
      categoryLabelEn: "Black Tea",
      tag: "დანამატებით",
      tagEn: "With Additions",
      price: "8.50 ₾ / 50 გრ",
      priceEn: "8.50 ₾ / 50 g",
      description: "შავი ჩაი + ბროწეულის წვენი + ასკილი + კარკადე.",
      descriptionEn: "Black tea + pomegranate juice + rosehip + hibiscus.",
    },
    {
      name: "შავი ჩაი ალუბლით",
      nameEn: "Black Tea with Cherry",
      type: "tea",
      category: "black-tea",
      categoryLabel: "შავი ჩაი",
      categoryLabelEn: "Black Tea",
      tag: "დანამატებით",
      tagEn: "With Additions",
      price: "8.50 ₾ / 50 გრ",
      priceEn: "8.50 ₾ / 50 g",
      description: "შავი ჩაი + ალუბლები.",
      descriptionEn: "Black tea + cherries.",
    },
    {
      name: "ბერგამოტი",
      nameEn: "Bergamot (Earl Grey)",
      type: "tea",
      category: "black-tea",
      categoryLabel: "შავი ჩაი",
      categoryLabelEn: "Black Tea",
      tag: "ციტრუსოვანი",
      tagEn: "Citrusy",
      price: "",
      priceEn: "",
      description:
        "შავი ჩაი + ბერგამოტის ექსტრაქტი — ნაზი ციტრუსოვანი ნოტებით.",
      descriptionEn: "Black tea + bergamot extract — with gentle citrus notes.",
    },

    // ================= მწვანე ჩაი =================
    {
      name: "მარგალიტი",
      nameEn: "Gunpowder Pearl",
      type: "tea",
      category: "green-tea",
      categoryLabel: "მწვანე ჩაი",
      categoryLabelEn: "Green Tea",
      tag: "ჩინეთი",
      tagEn: "China",
      price: "7.00 ₾ / 50 გრ",
      priceEn: "7.00 ₾ / 50 g",
      description:
        "ჩინეთი — ინტენსიური გემოს მწვანე ჩაი განსაკუთრებული, ხელით დახვევის დამუშავებით.",
      descriptionEn:
        "China — intensely flavored green tea crafted with special hand-rolling.",
    },
    {
      name: "ჩუნ მიი",
      nameEn: "Chun Mee",
      type: "tea",
      category: "green-tea",
      categoryLabel: "მწვანე ჩაი",
      categoryLabelEn: "Green Tea",
      tag: "მსუბუქი",
      tagEn: "Light",
      price: "6.00 ₾ / 50 გრ",
      priceEn: "6.00 ₾ / 50 g",
      description:
        "ჩინეთი — მსუბუქი გემოს ჩაი, ცნობილი როგორც „ძვირფასი წარბი“.",
      descriptionEn:
        "China — light-tasting green tea, known as 'Precious Eyebrow'.",
    },
    {
      name: "მწვანე მაიმუნი",
      nameEn: "Green Monkey",
      type: "tea",
      category: "green-tea",
      categoryLabel: "მწვანე ჩაი",
      categoryLabelEn: "Green Tea",
      tag: "დაბალანსებული",
      tagEn: "Balanced",
      price: "17.50 ₾ / 50 გრ",
      priceEn: "17.50 ₾ / 50 g",
      description: "ჩინეთი — დაბალანსებული გემოს კლასიკური მწვანე ჩაი.",
      descriptionEn: "China — a classic green tea with a balanced flavor.",
    },
    {
      name: "მწვანე ჩაი ჯინჯერით",
      nameEn: "Green Tea with Ginger",
      type: "tea",
      category: "green-tea",
      categoryLabel: "მწვანე ჩაი",
      categoryLabelEn: "Green Tea",
      tag: "დანამატებით",
      tagEn: "With Additions",
      price: "9.00 ₾ / 50 გრ",
      priceEn: "9.00 ₾ / 50 g",
      description: "მწვანე ჩაი + ლიმონის ნაჭრები + ჯინჯერი + სტაფილო.",
      descriptionEn: "Green tea + lemon pieces + ginger + carrot.",
    },
    {
      name: "მწიფე მანგო & მწვანე ჩაი",
      nameEn: "Ripe Mango & Green Tea",
      type: "tea",
      category: "green-tea",
      categoryLabel: "მწვანე ჩაი",
      categoryLabelEn: "Green Tea",
      tag: "დანამატებით",
      tagEn: "With Additions",
      price: "9.00 ₾ / 50 გრ",
      priceEn: "9.00 ₾ / 50 g",
      description: "მწვანე ჩაი + მანგოს კუბები + პაპაიას კუბები + გულყვითელა.",
      descriptionEn: "Green tea + mango cubes + papaya cubes + marigold.",
    },
    {
      name: "ჟასმინი",
      nameEn: "Jasmine",
      type: "tea",
      category: "green-tea",
      categoryLabel: "მწვანე ჩაი",
      categoryLabelEn: "Green Tea",
      tag: "ყვავილოვანი",
      tagEn: "Floral",
      price: "9.00 ₾ / 50 გრ",
      priceEn: "9.00 ₾ / 50 g",
      description:
        "მწვანე ჩაი + ჟასმინის ფურცლები — დაბალანსებული და სურნელოვანი ნაზავი ფუძიანის პროვინციიდან.",
      descriptionEn:
        "Green tea + jasmine petals — a balanced, fragrant blend from Fujian province.",
    },
    {
      name: "რძიანი ულუნი",
      nameEn: "Milk Oolong",
      type: "tea",
      category: "green-tea",
      categoryLabel: "მწვანე ჩაი / ულუნი",
      categoryLabelEn: "Green Tea / Oolong",
      tag: "რძის ორთქლზე",
      tagEn: "Milk-Steamed",
      price: "16.00 ₾ / 50 გრ",
      priceEn: "16.00 ₾ / 50 g",
      description:
        "მწვანე ჩაი დამუშავებული რძის ორთქლზე — ულუნისებრი დამუშავებით.",
      descriptionEn: "Green tea steamed with milk — oolong-style processing.",
    },

    // ================= მცენარეული ჩაი =================
    {
      name: "როიბუში",
      nameEn: "Rooibos",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      categoryLabelEn: "Herbal Tea",
      tag: "უკოფეინო",
      tagEn: "Caffeine-Free",
      price: "8.50 ₾ / 50 გრ",
      priceEn: "8.50 ₾ / 50 g",
      description:
        "სამხრეთ აფრიკა — მდიდარია ანტიოქსიდანტებით, სრულიად უკოფეინო.",
      descriptionEn:
        "South Africa — rich in antioxidants, completely caffeine-free.",
    },
    {
      name: "როიბუში ციტრუსით",
      nameEn: "Rooibos with Citrus",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      categoryLabelEn: "Herbal Tea",
      tag: "უკოფეინო",
      tagEn: "Caffeine-Free",
      price: "9.00 ₾ / 50 გრ",
      priceEn: "9.00 ₾ / 50 g",
      description: "წითელი როიბუში + ციტრუსის ნაჭრები + ქაცვი.",
      descriptionEn: "Red rooibos + citrus pieces + sea buckthorn.",
    },
    {
      name: "როიბუში ჟოლო და ვანილით",
      nameEn: "Rooibos with Raspberry & Vanilla",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      categoryLabelEn: "Herbal Tea",
      tag: "უკოფეინო",
      tagEn: "Caffeine-Free",
      price: "9.50 ₾ / 50 გრ",
      priceEn: "9.50 ₾ / 50 g",
      description: "წითელი როიბუში + ჟოლო + ვანილის არომატი.",
      descriptionEn: "Red rooibos + raspberry + vanilla aroma.",
    },
    {
      name: "როიბუში ვარდის კოკრებით და ნუშით",
      nameEn: "Rooibos with Rosebuds & Almond",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      categoryLabelEn: "Herbal Tea",
      tag: "უკოფეინო",
      tagEn: "Caffeine-Free",
      price: "8.50 ₾ / 50 გრ",
      priceEn: "8.50 ₾ / 50 g",
      description: "წითელი როიბუში + ნუშის ნატეხები + ვარდის კოკრები/ფურცლები.",
      descriptionEn: "Red rooibos + almond flakes + rosebuds/petals.",
    },
    {
      name: "ჯადოსნური მწვანე",
      nameEn: "Magic Green",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      categoryLabelEn: "Herbal Tea",
      tag: "უკოფეინო",
      tagEn: "Caffeine-Free",
      price: "8.50 ₾ / 50 გრ",
      priceEn: "8.50 ₾ / 50 g",
      description: "მწვანე როიბუში + მანგოს ნაჭრები + სტაფილოს ნაჭრები.",
      descriptionEn: "Green rooibos + mango pieces + carrot pieces.",
    },
    {
      name: "ქალბატონი გვირილა",
      nameEn: "Lady Chamomile",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      categoryLabelEn: "Herbal Tea",
      tag: "დამამშვიდებელი",
      tagEn: "Calming",
      price: "9.00 ₾ / 50 გრ",
      priceEn: "9.00 ₾ / 50 g",
      description: "ასკილი + ციტრუსის ნაჭრები + გვირილები + პიტნა.",
      descriptionEn: "Rosehip + citrus pieces + chamomile + mint.",
    },
    {
      name: "სიცილიური ფორთოხალი",
      nameEn: "Sicilian Orange",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      categoryLabelEn: "Herbal Tea",
      tag: "ციტრუსოვანი",
      tagEn: "Citrusy",
      price: "",
      priceEn: "",
      description: "ფორთოხლის ნაჭრები + ვაშლის ნაჭრები + კარკადე.",
      descriptionEn: "Orange pieces + apple pieces + hibiscus.",
    },
    {
      name: "კარკადე",
      nameEn: "Hibiscus (Karkade)",
      type: "tea",
      category: "herbal-tea",
      categoryLabel: "მცენარეული ჩაი",
      categoryLabelEn: "Herbal Tea",
      tag: "უკოფეინო & ვიტამინი C",
      tagEn: "Caffeine-Free & Vitamin C",
      price: "8.00 ₾ / 50 გრ",
      priceEn: "8.00 ₾ / 50 g",
      description:
        "ხასხასა წითელი ფერისა და ოდნავ მჟავე გემოს სასმელი. მდიდარია ანტიოქსიდანტებით, ბეტა-კაროტინითა და ვიტამინი C-ით. ხელს უწყობს წნევის, ქოლესტერინისა და სისხლში შაქრის რეგულირებას, ღვიძლის დეტოქსს და ანთების პრევენციას. (თუ იღებთ წნევის წამლებს, გაიარეთ კონსულტაცია ექიმთან).",
      descriptionEn:
        "A vibrant red, slightly tart infusion rich in antioxidants, beta-carotene, and vitamin C. Supports blood pressure, cholesterol, and blood sugar regulation, liver detox, and inflammation prevention. (Consult a doctor if taking blood pressure medication.)",
    },

    // ================= ხილის ჩაი =================
    {
      name: "ველური ალუბალი",
      nameEn: "Wild Cherry",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      categoryLabelEn: "Fruit Tea",
      tag: "კარკადე",
      tagEn: "Hibiscus",
      price: "8.50 ₾ / 50 გრ",
      priceEn: "8.50 ₾ / 50 g",
      description: "კარკადე + ვარდის ფურცლები + ვაშლის ნაჭრები + ალუბლები.",
      descriptionEn: "Hibiscus + rose petals + apple pieces + cherries.",
    },
    {
      name: "ტყის კენკრა",
      nameEn: "Forest Berries",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      categoryLabelEn: "Fruit Tea",
      tag: "კენკროვანი",
      tagEn: "Berry",
      price: "8.50 ₾ / 50 გრ",
      priceEn: "8.50 ₾ / 50 g",
      description:
        "კენკრა + შავი მოცხარის ფოთლები + მოცვი + კარკადე + ვაშლის ნაჭრები.",
      descriptionEn:
        "Berries + blackcurrant leaves + blueberry + hibiscus + apple pieces.",
    },
    {
      name: "პაპას კენკრის ბაღი",
      nameEn: "Grandpa's Berry Garden",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      categoryLabelEn: "Fruit Tea",
      tag: "კენკროვანი",
      tagEn: "Berry",
      price: "9.00 ₾ / 50 გრ",
      priceEn: "9.00 ₾ / 50 g",
      description:
        "შავი მოცხარი + მაყვალი + ჟოლო + კარკადე + მარწყვის ნაჭრები.",
      descriptionEn:
        "Blackcurrant + blackberry + raspberry + hibiscus + strawberry pieces.",
    },
    {
      name: "12 კენკრა",
      nameEn: "12 Berries",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      categoryLabelEn: "Fruit Tea",
      tag: "კენკროვანი",
      tagEn: "Berry",
      price: "9.00 ₾ / 50 გრ",
      priceEn: "9.00 ₾ / 50 g",
      description: "ანწლის ნაყოფი + ყურძენი + ქლიავი + კარკადე + თუთა + ჟოლო.",
      descriptionEn:
        "Elderberry + grape + plum + hibiscus + mulberry + raspberry.",
    },
    {
      name: "ხილის კოქტეილი",
      nameEn: "Fruit Cocktail",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      categoryLabelEn: "Fruit Tea",
      tag: "არომატული",
      tagEn: "Aromatic",
      price: "9.00 ₾ / 50 გრ",
      priceEn: "9.00 ₾ / 50 g",
      description: "კარკადე + ასკილი + ყურძენი + დარიჩინის ჩხირები + მოცვი.",
      descriptionEn:
        "Hibiscus + rosehip + grape + cinnamon sticks + blueberry.",
    },
    {
      name: "ხილის ბაღი",
      nameEn: "Fruit Garden",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      categoryLabelEn: "Fruit Tea",
      tag: "ციტრუსი",
      tagEn: "Citrus",
      price: "8.50 ₾ / 50 გრ",
      priceEn: "8.50 ₾ / 50 g",
      description: "კარკადე + ვარდის ფურცლები + ვაშლის ნაჭრები + ციტრუსი.",
      descriptionEn: "Hibiscus + rose petals + apple pieces + citrus.",
    },
    {
      name: "სიყვარულის ელექსირი",
      nameEn: "Love Elixir",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      categoryLabelEn: "Fruit Tea",
      tag: "პიკანტური",
      tagEn: "Spicy",
      price: "9.00 ₾ / 50 გრ",
      priceEn: "9.00 ₾ / 50 g",
      description:
        "ვაშლის ჩირი + კარკადე + ასკილი + პერუს წიწაკა + მარწყვის ნაჭრები.",
      descriptionEn:
        "Dried apple + hibiscus + rosehip + Peruvian pepper + strawberry pieces.",
    },
    {
      name: "მარწყვი პიტნით",
      nameEn: "Strawberry Mint",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      categoryLabelEn: "Fruit Tea",
      tag: "გამაგრილებელი",
      tagEn: "Refreshing",
      price: "9.00 ₾ / 50 გრ",
      priceEn: "9.00 ₾ / 50 g",
      description: "მარწყვის კუბები + პიტნა + ვაშლის ჩირი.",
      descriptionEn: "Strawberry cubes + mint + dried apple.",
    },
    {
      name: "იამაიკის წყაროები",
      nameEn: "Jamaica Springs",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      categoryLabelEn: "Fruit Tea",
      tag: "ტროპიკული",
      tagEn: "Tropical",
      price: "9.00 ₾ / 50 გრ",
      priceEn: "9.00 ₾ / 50 g",
      description:
        "კარკადე + ვარდის ფურცლები + მანგოს & ანანასის ნაჭრები + სტაფილო.",
      descriptionEn:
        "Hibiscus + rose petals + mango & pineapple pieces + carrot.",
    },
    {
      name: "გაზაფხულის ელჩი",
      nameEn: "Spring Ambassador",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      categoryLabelEn: "Fruit Tea",
      tag: "მსუბუქი",
      tagEn: "Light",
      price: "9.00 ₾ / 50 გრ",
      priceEn: "9.00 ₾ / 50 g",
      description:
        "ვაშლის ნაჭრები + ლიმონის მცენარე/ვერბენა + ღიღილოს ფურცლები.",
      descriptionEn: "Apple pieces + lemon verbena + cornflower petals.",
    },
    {
      name: "მზის ყვავილი",
      nameEn: "Sun Flower",
      type: "tea",
      category: "fruit-tea",
      categoryLabel: "ხილის ჩაი",
      categoryLabelEn: "Fruit Tea",
      tag: "არომატული",
      tagEn: "Aromatic",
      price: "9.00 ₾ / 50 გრ",
      priceEn: "9.00 ₾ / 50 g",
      description: "არომატული ხილისა და ყვავილების გამორჩეული ნაზავი.",
      descriptionEn: "A distinctive blend of aromatic fruits and flowers.",
    },

    // ================= სხვა / სპეციალური ჩაი =================
    {
      name: "ჩინური პუ ერი",
      nameEn: "Chinese Pu-erh",
      type: "tea",
      category: "special-tea",
      categoryLabel: "პუ ერი",
      categoryLabelEn: "Pu-erh",
      tag: "დაძველებული",
      tagEn: "Aged",
      price: "9.50 ₾ / 50 გრ",
      priceEn: "9.50 ₾ / 50 g",
      description:
        "ჩინეთი — შავი ჩაი პუერისებრი დამუშავებით, ცნობილი როგორც ჩაის სამყაროს ვისკი.",
      descriptionEn:
        "China — pu-erh processed black tea, known as the whiskey of the tea world.",
    },
    {
      name: "ჩინური თეთრი დრაკონი",
      nameEn: "Chinese White Dragon",
      type: "tea",
      category: "special-tea",
      categoryLabel: "თეთრი ჩაი",
      categoryLabelEn: "White Tea",
      tag: "პრემიუმ",
      tagEn: "Premium",
      price: "16.00 ₾ / 50 გრ",
      priceEn: "16.00 ₾ / 50 g",
      description:
        "უმაღლესი ხარისხის ჩინური თეთრი ჩაი ნაზი, დახვეწილი გემოთი და არომატით.",
      descriptionEn:
        "Top-grade Chinese white tea with a delicate, refined taste and aroma.",
    },
  ];

  const coffeeSection = document.getElementById("coffee");
  const teaSection = document.getElementById("tea");
  const coffeeGrid = document.getElementById("coffeeGrid");
  const teaGrid = document.getElementById("teaGrid");
  const noResults = document.getElementById("noResults");
  const resultsCount = document.getElementById("resultsCount");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const modal = document.getElementById("productModal");
  const modalClose = document.getElementById("modalClose");

  let currentCategory = "all";
  let currentLang = localStorage.getItem("siteLang") || "ka";
  let activeModalItem = null;
  let currentSort = "default";

  function parsePrice(priceStr) {
    if (!priceStr) return null;
    const match = String(priceStr)
      .replace(",", ".")
      .match(/[\d.]+/);
    return match ? parseFloat(match[0]) : null;
  }
  // ყავის სიმძლავრის / კოფეინის დონე (0-5)
  function getCoffeeStrength(item) {
    if (item.type !== "coffee") return null;
    if (typeof item.strength === "number") return item.strength;

    const name = item.name.toLowerCase();
    const desc = (item.description || "").toLowerCase();

    if (name.includes("უკოფეინო")) return 0;
    if (
      name.includes("ესპრესო") ||
      name.includes("იტალიური") ||
      name.includes("ექსტრა") ||
      name.includes("გურმეტი") ||
      name.includes("იავა") ||
      desc.includes("ძალიან ძლიერი") ||
      desc.includes("მაღალი ინტენსივობა")
    ) {
      return 5;
    }
    if (
      name.includes("ეთიოპია") ||
      name.includes("კენია") ||
      name.includes("სუმატრა") ||
      name.includes("გვატემალა") ||
      desc.includes("მაღალი კოფეინ") ||
      desc.includes("სქელი ტანი")
    ) {
      return 4;
    }
    if (
      name.includes("ბრაზილია") ||
      name.includes("ბერძნული") ||
      name.includes("სისაური ბლენდი") ||
      name.includes("ფრანგული") ||
      item.category === "flavored-coffee" ||
      desc.includes("ყველაზე ნაკლები კოფეინ")
    ) {
      return 2;
    }
    return 3;
  }

  function renderStrengthHtml(item, extraClass = "") {
    const level = getCoffeeStrength(item);
    if (level === null) return "";

    const label = currentLang === "en" ? "Strength:" : "სიძლიერე:";
    let dots = "";
    for (let i = 1; i <= 5; i++) {
      dots += `<span class="strength-dot ${i <= level ? "filled" : ""}"></span>`;
    }

    return `
      <div class="strength-meter ${extraClass}" aria-label="${label} ${level}/5">
        <span>${label}</span>
        <div class="strength-dots">${dots}</div>
      </div>
    `;
  }

  function getLocalized(item) {
    const isEn = currentLang === "en";
    return {
      name: isEn && item.nameEn ? item.nameEn : item.name,
      categoryLabel:
        isEn && item.categoryLabelEn
          ? item.categoryLabelEn
          : item.categoryLabel,
      tag: isEn && item.tagEn ? item.tagEn : item.tag,
      price: isEn && item.priceEn !== undefined ? item.priceEn : item.price,
      description:
        isEn && item.descriptionEn ? item.descriptionEn : item.description,
      moreText: isEn ? "View details →" : "სრულად ნახვა →",
    };
  }

  function createCard(item) {
    const loc = getLocalized(item);
    const card = document.createElement("div");
    card.className = "product-card";
    const priceHtml = loc.price
      ? `<span class="product-price">${loc.price}</span>`
      : "";
    card.innerHTML = `
      <div class="product-card-top">
        <span class="product-badge">${loc.categoryLabel}</span>
        <span class="product-tag">${loc.tag}</span>
      </div>
      <h3>${loc.name}</h3>
      ${renderStrengthHtml(item)}
      <p>${loc.description}</p>
      <div class="product-card-bottom">
        <button type="button" class="card-more-btn">${loc.moreText}</button>
        ${priceHtml}
      </div>
    `;
    card.addEventListener("click", () => openModal(item));
    return card;
  }

  function renderProducts(list) {
    if (resultsCount) {
      const count = list.length;
      if (currentLang === "en") {
        resultsCount.textContent = `Found: ${count} ${count === 1 ? "product" : "products"}`;
      } else {
        resultsCount.textContent = `ნაპოვნია: ${count} პროდუქტი`;
      }
    }
    coffeeGrid.innerHTML = "";
    teaGrid.innerHTML = "";

    const coffees = list.filter((item) => item.type === "coffee");
    const teas = list.filter((item) => item.type === "tea");

    if (list.length === 0) {
      coffeeSection.style.display = "none";
      teaSection.style.display = "none";
      noResults.style.display = "block";
      return;
    }

    noResults.style.display = "none";

    if (coffees.length > 0) {
      coffeeSection.style.display = "block";
      coffees.forEach((item) => coffeeGrid.appendChild(createCard(item)));
    } else {
      coffeeSection.style.display = "none";
    }

    if (teas.length > 0) {
      teaSection.style.display = "block";
      teas.forEach((item) => teaGrid.appendChild(createCard(item)));
    } else {
      teaSection.style.display = "none";
    }
  }

  function filterProducts() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const filtered = products.filter((item) => {
      const matchCategory =
        currentCategory === "all" || item.category === currentCategory;
      const matchSearch =
        item.name.toLowerCase().includes(query) ||
        (item.nameEn && item.nameEn.toLowerCase().includes(query)) ||
        item.description.toLowerCase().includes(query) ||
        (item.descriptionEn &&
          item.descriptionEn.toLowerCase().includes(query)) ||
        item.tag.toLowerCase().includes(query) ||
        (item.tagEn && item.tagEn.toLowerCase().includes(query)) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        (item.categoryLabelEn &&
          item.categoryLabelEn.toLowerCase().includes(query));
      return matchCategory && matchSearch;
    });

    if (currentSort === "price-asc" || currentSort === "price-desc") {
      filtered.sort((a, b) => {
        const priceA = parsePrice(a.price);
        const priceB = parsePrice(b.price);
        // ფასის გარეშე პროდუქტები ყოველთვის ბოლოში დარჩეს
        if (priceA === null && priceB === null) return 0;
        if (priceA === null) return 1;
        if (priceB === null) return -1;
        return currentSort === "price-asc" ? priceA - priceB : priceB - priceA;
      });
    } else if (
      currentSort === "strength-asc" ||
      currentSort === "strength-desc"
    ) {
      filtered.sort((a, b) => {
        const strA = getCoffeeStrength(a);
        const strB = getCoffeeStrength(b);
        // ჩაი (რომელსაც სიძლიერის შკალა არ აქვს) ბოლოში დარჩეს
        if (strA === null && strB === null) return 0;
        if (strA === null) return 1;
        if (strB === null) return -1;
        return currentSort === "strength-asc" ? strA - strB : strB - strA;
      });
    }

    renderProducts(filtered);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.category;
      filterProducts();
    });
  });

  if (searchInput) {
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        currentSort = sortSelect.value;
        filterProducts();
      });
    }
    searchInput.addEventListener("input", () => {
      if (clearSearchBtn) {
        clearSearchBtn.classList.toggle(
          "show",
          searchInput.value.trim().length > 0,
        );
      }
      filterProducts();
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      clearSearchBtn.classList.remove("show");
      searchInput.focus();
      filterProducts();
    });
  }

  function updateModalContent(item) {
    const loc = getLocalized(item);
    document.getElementById("modalBadge").textContent = loc.categoryLabel;
    document.getElementById("modalTitle").textContent = loc.name;
    document.getElementById("modalSubtitle").textContent = loc.price
      ? `${loc.tag}  •  ${loc.price}`
      : loc.tag;

    const modalSubtitleEl = document.getElementById("modalSubtitle");

    // ძველი სიძლიერისა და კალკულატორის ბლოკების გასუფთავება
    const existingStrength = document.getElementById("modalStrengthBox");
    if (existingStrength) existingStrength.remove();
    const existingCalc = document.getElementById("modalWeightCalc");
    if (existingCalc) existingCalc.remove();

    // სიძლიერის შკალა
    const strengthHtml = renderStrengthHtml(item, "modal-strength");
    if (strengthHtml && modalSubtitleEl) {
      modalSubtitleEl.insertAdjacentHTML(
        "afterend",
        `<div id="modalStrengthBox">${strengthHtml}</div>`,
      );
    }

    // გრამაჟისა და ფასის კალკულატორი
    const basePrice = parsePrice(item.price);
    const modalDescEl = document.getElementById("modalDesc");
    if (basePrice !== null && modalDescEl) {
      const isCoffee = item.type === "coffee";
      const baseWeight = isCoffee ? 100 : 50;
      const weights = isCoffee ? [100, 250, 500, 1000] : [50, 100, 250];
      const isEn = currentLang === "en";
      const label = isEn ? "Select weight:" : "აირჩიე გრამაჟი:";
      const totalLabel = isEn ? "Price:" : "ფასი:";

      const formatWeight = (w) => {
        if (w >= 1000) return isEn ? "1 kg" : "1 კგ";
        return isEn ? `${w} g` : `${w} გრ`;
      };

      const calcBox = document.createElement("div");
      calcBox.id = "modalWeightCalc";
      calcBox.className = "weight-calc";
      calcBox.innerHTML = `
        <span class="weight-calc-label">${label}</span>
        <div class="weight-buttons">
          ${weights
            .map(
              (w, idx) =>
                `<button type="button" class="weight-btn ${idx === 0 ? "active" : ""}" data-weight="${w}">${formatWeight(w)}</button>`,
            )
            .join("")}
        </div>
        <div class="weight-total">${totalLabel} <span id="weightTotalVal">${basePrice.toFixed(2)} ₾</span></div>
      `;

      const weightBtns = calcBox.querySelectorAll(".weight-btn");
      const totalValEl = calcBox.querySelector("#weightTotalVal");

      weightBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          weightBtns.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const w = Number(btn.dataset.weight);
          const total = (basePrice / baseWeight) * w;
          totalValEl.textContent = `${total.toFixed(2)} ₾`;
        });
      });

      modalDescEl.parentNode.insertBefore(calcBox, modalDescEl);
    }

    modalDescEl.textContent = loc.description;
  }

  function openModal(item) {
    activeModalItem = item;
    updateModalContent(item);
    modal.classList.add("open");
  }

  if (modalClose) {
    modalClose.addEventListener("click", () => {
      modal.classList.remove("open");
      activeModalItem = null;
    });
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("open");
        activeModalItem = null;
      }
    });
  }

  // მოდალის დახურვა Escape ღილაკით
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      modal.classList.remove("open");
      activeModalItem = null;
    }
  });

  // ენის გადართვის მოსმენა lang.js-დან
  window.addEventListener("languageChanged", (e) => {
    currentLang = e.detail.lang;
    filterProducts();
    if (activeModalItem && modal.classList.contains("open")) {
      updateModalContent(activeModalItem);
    }
  });
  // ================= ყავის შერჩევის ქვიზი =================
  const openQuizBtn = document.getElementById("openQuizBtn");
  const quizModal = document.getElementById("quizModal");
  const quizClose = document.getElementById("quizClose");
  const quizContent = document.getElementById("quizContent");

  let quizStep = 0;
  let quizAnswers = {};

  function getQuizSteps() {
    const isEn = currentLang === "en";
    return [
      {
        key: "strength",
        question: isEn
          ? "What coffee strength do you prefer?"
          : "რა სიძლიერის ყავა გიყვარს?",
        options: [
          {
            value: "mild",
            label: isEn ? "🌸 Mild & Smooth" : "🌸 მსუბუქი და ნაზი",
          },
          {
            value: "medium",
            label: isEn ? "☕ Balanced Medium" : "☕ საშუალო / დაბალანსებული",
          },
          {
            value: "strong",
            label: isEn ? "🔥 Strong & Intense" : "🔥 ძლიერი და ინტენსიური",
          },
          { value: "decaf", label: isEn ? "🌙 Caffeine-Free" : "🌙 უკოფეინო" },
        ],
      },
      {
        key: "flavor",
        question: isEn
          ? "Which flavor profile sounds best?"
          : "როგორი გემოს პროფილი გირჩევნია?",
        options: [
          {
            value: "classic",
            label: isEn ? "🤎 Classic & Smooth" : "🤎 კლასიკური",
          },
          {
            value: "choco",
            label: isEn ? "🍫 Chocolate & Nutty" : "🍫 შოკოლადი და თხილი",
          },
          {
            value: "fruity",
            label: isEn ? "🍊 Citrus & Fruity" : "🍊 ციტრუსოვანი / ხილოვანი",
          },
          {
            value: "flavored",
            label: isEn ? "✨ Sweet Aromas" : "✨ არომატული დანამატები",
          },
        ],
      },
      {
        key: "brew",
        question: isEn
          ? "How do you usually brew coffee?"
          : "როგორ ამზადებ ყავას?",
        options: [
          {
            value: "turkish",
            label: isEn ? "☕ Turkish / Cezve" : "☕ თურქული (ჯეზვე)",
          },
          {
            value: "espresso",
            label: isEn ? "⚡ Espresso / Machine" : "⚡ ესპრესო / აპარატი",
          },
          {
            value: "any",
            label: isEn ? "🎲 Any method" : "🎲 ნებისმიერი წესით",
          },
        ],
      },
    ];
  }

  function getQuizRecommendations() {
    const coffees = products.filter((p) => p.type === "coffee");

    if (quizAnswers.strength === "decaf") {
      return coffees.filter((p) => p.name.includes("უკოფეინო"));
    }

    const scored = coffees.map((item) => {
      let score = 0;
      const strength = getCoffeeStrength(item) || 0;
      const text = `${item.name} ${item.tag} ${item.description}`.toLowerCase();

      if (quizAnswers.strength === "mild" && strength > 0 && strength <= 2)
        score += 3;
      if (quizAnswers.strength === "medium" && strength === 3) score += 3;
      if (quizAnswers.strength === "strong" && strength >= 4) score += 3;
      if (item.name.includes("უკოფეინო")) score -= 5;

      if (
        quizAnswers.flavor === "classic" &&
        (text.includes("კლასიკ") || text.includes("დაბალანს"))
      )
        score += 2;
      if (
        quizAnswers.flavor === "choco" &&
        (text.includes("შოკოლად") || text.includes("თხილ"))
      )
        score += 3;
      if (
        quizAnswers.flavor === "fruity" &&
        (text.includes("ციტრუს") ||
          text.includes("ხილ") ||
          text.includes("მჟავიან"))
      )
        score += 3;
      if (
        quizAnswers.flavor === "flavored" &&
        item.category === "flavored-coffee"
      )
        score += 4;

      if (quizAnswers.brew === "turkish" && text.includes("თურქ")) score += 2;
      if (
        quizAnswers.brew === "espresso" &&
        (text.includes("ესპრესო") || text.includes("აპარატ"))
      )
        score += 2;

      return { item, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 3).map((s) => s.item);
  }

  function renderQuiz() {
    if (!quizContent) return;
    const isEn = currentLang === "en";
    const steps = getQuizSteps();

    if (quizStep < steps.length) {
      const step = steps[quizStep];
      quizContent.innerHTML = `
        <span class="quiz-step-badge">${isEn ? `Step ${quizStep + 1} of ${steps.length}` : `ნაბიჯი ${quizStep + 1} / ${steps.length}`}</span>
        <h2 class="quiz-question">${step.question}</h2>
        <div class="quiz-options">
          ${step.options
            .map(
              (opt) =>
                `<button type="button" class="quiz-option-btn" data-val="${opt.value}">${opt.label}</button>`,
            )
            .join("")}
        </div>
        ${
          quizStep > 0
            ? `<div class="quiz-actions"><button type="button" class="quiz-secondary-btn" id="quizBackBtn">${isEn ? "← Back" : "← უკან"}</button></div>`
            : ""
        }
      `;

      quizContent.querySelectorAll(".quiz-option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          quizAnswers[step.key] = btn.dataset.val;
          if (step.key === "strength" && btn.dataset.val === "decaf") {
            quizStep = steps.length;
          } else {
            quizStep++;
          }
          renderQuiz();
        });
      });

      const backBtn = document.getElementById("quizBackBtn");
      if (backBtn) {
        backBtn.addEventListener("click", () => {
          quizStep--;
          renderQuiz();
        });
      }
    } else {
      const recs = getQuizRecommendations();
      quizContent.innerHTML = `
        <span class="quiz-step-badge">${isEn ? "✨ Recommended for you" : "✨ შენთვის რეკომენდებული"}</span>
        <h2 class="quiz-question">${isEn ? "Your ideal coffee matches:" : "შენი იდეალური ყავები:"}</h2>
        <div class="quiz-results-list">
          ${recs
            .map((item, idx) => {
              const loc = getLocalized(item);
              return `
                <div class="quiz-result-card" data-idx="${idx}">
                  <div class="quiz-result-top">
                    <h4>${loc.name}</h4>
                    <span class="quiz-result-price">${loc.price || ""}</span>
                  </div>
                  ${renderStrengthHtml(item)}
                  <p>${loc.tag}</p>
                </div>
              `;
            })
            .join("")}
        </div>
        <div class="quiz-actions">
          <button type="button" class="quiz-secondary-btn" id="quizRestartBtn">${isEn ? "↻ Start over" : "↻ თავიდან"}</button>
        </div>
      `;

      quizContent.querySelectorAll(".quiz-result-card").forEach((card) => {
        card.addEventListener("click", () => {
          const picked = recs[Number(card.dataset.idx)];
          quizModal.classList.remove("open");
          openModal(picked);
        });
      });

      document
        .getElementById("quizRestartBtn")
        .addEventListener("click", () => {
          quizStep = 0;
          quizAnswers = {};
          renderQuiz();
        });
    }
  }

  if (openQuizBtn && quizModal) {
    openQuizBtn.addEventListener("click", () => {
      quizStep = 0;
      quizAnswers = {};
      renderQuiz();
      quizModal.classList.add("open");
    });
  }

  if (quizClose && quizModal) {
    quizClose.addEventListener("click", () =>
      quizModal.classList.remove("open"),
    );
  }

  if (quizModal) {
    quizModal.addEventListener("click", (e) => {
      if (e.target === quizModal) quizModal.classList.remove("open");
    });
  }
  filterProducts();
  // 1. მდიდრული „ციფრების ზოლი“ (Stats Strip) — ჩნდება მხოლოდ მთავარ გვერდზე Hero-ს ქვემოთ
  const heroSection = document.querySelector(".hero");
  if (heroSection && !document.querySelector(".stats-strip")) {
    const statsStrip = document.createElement("section");
    statsStrip.className = "stats-strip reveal-item";
    const isEn = (localStorage.getItem("siteLang") || "ka") === "en";
    statsStrip.innerHTML = `
      <div class="stats-grid">
        <div class="stat-item">
          <span class="stat-number" data-target="69" data-suffix="+">0</span>
          <span class="stat-label">${isEn ? "Coffee & Tea Varieties" : "სახეობის ყავა და ჩაი"}</span>
        </div>
        <div class="stat-item">
          <span class="stat-number" data-target="100" data-suffix="%">0</span>
          <span class="stat-label">${isEn ? "Freshly Roasted" : "ახლად მოხალული"}</span>
        </div>
        <div class="stat-item">
          <span class="stat-number" data-target="2" data-suffix="">0</span>
          <span class="stat-label">${isEn ? "Branches in Tbilisi" : "ფილიალი თბილისში"}</span>
        </div>
      </div>
    `;
    heroSection.after(statsStrip);

    // ციფრების ნაზი count-up ანიმაცია
    const animateStats = () => {
      statsStrip.querySelectorAll(".stat-number").forEach((el) => {
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || "";
        const duration = 1200;
        const startTime = performance.now();

        const step = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target) + suffix;
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    };
    setTimeout(animateStats, 400);
  }

  // 2. Scroll Reveal (ბარათებისა და სექციების ნაზი გამოჩენა ჩამოსქროლვისას)
  const revealTargets = document.querySelectorAll(
    ".section-title, .feature-card, .info-card, .about-card, .product-card, .stats-strip",
  );
  revealTargets.forEach((el) => el.classList.add("reveal-item"));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
  );

  revealTargets.forEach((el) => revealObserver.observe(el));
});
